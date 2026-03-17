import React from 'react';
import { Button, Form, Input, InputNumber, Modal, Space } from 'antd';
import { Service } from './types';

type ServiceModalProps = {
  visible: boolean;
  onClose: () => void;
  onSave: (service: Service) => void;
  editingService: Service | null;
};

const ServiceModal: React.FC<ServiceModalProps> = ({ visible, onClose, onSave, editingService }) => {
  const [form] = Form.useForm();

  React.useEffect(() => {
    if (visible) {
      if (editingService) {
        form.setFieldsValue(editingService);
      } else {
        form.resetFields();
      }
    }
  }, [visible, editingService, form]);

  const onFinish = (values: any) => {
    onSave({
      id: editingService?.id || `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name: values.name,
      price: values.price,
      duration: values.duration,
    });
    onClose();
  };

  return (
    <Modal
      width={600}
      title={editingService ? 'Sửa dịch vụ' : 'Thêm dịch vụ'}
      visible={visible}
      onCancel={onClose}
      footer={null}
      destroyOnClose
    >
      <Form form={form} layout='vertical' onFinish={onFinish}>
        <Form.Item name='name' label='Tên dịch vụ' rules={[{ required: true, message: 'Nhập tên dịch vụ' }]}>
          <Input />
        </Form.Item>
        <Form.Item name='price' label='Giá (đ)' rules={[{ required: true, message: 'Nhập giá' }]}>
          <InputNumber min={0} style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item name='duration' label='Thời gian (phút)' rules={[{ required: true, message: 'Nhập thời gian' }]}>
          <InputNumber min={1} style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item>
          <Space>
            <Button type='primary' htmlType='submit'>Lưu</Button>
            <Button onClick={onClose}>Hủy</Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ServiceModal;
