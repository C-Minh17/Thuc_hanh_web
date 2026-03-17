import React from 'react';
import { Button, Form, Input, Modal, Rate, Space } from 'antd';
import { Appointment } from './types';

type ReviewModalProps = {
  visible: boolean;
  onClose: () => void;
  onSave: (appointmentId: string, rating: number, review: string) => void;
  appointment: Appointment | null;
};

const ReviewModal: React.FC<ReviewModalProps> = ({ visible, onClose, onSave, appointment }) => {
  const [form] = Form.useForm();

  React.useEffect(() => {
    if (visible) {
      form.setFieldsValue({ rating: 5, review: '' });
    }
  }, [visible, form]);

  const onFinish = (values: any) => {
    if (!appointment) return;
    onSave(appointment.id, values.rating, values.review);
    onClose();
  };

  return (
    <Modal
      title='Đánh giá dịch vụ'
      visible={visible}
      onCancel={onClose}
      footer={null}
      destroyOnClose
    >
      <Form form={form} layout='vertical' onFinish={onFinish}>
        <Form.Item name='rating' label='Đánh giá sao' rules={[{ required: true }]}>
          <Rate />
        </Form.Item>
        <Form.Item name='review' label='Bình luận' rules={[{ required: true, message: 'Nhập nội dung đánh giá' }]}>
          <Input.TextArea rows={4} />
        </Form.Item>
        <Form.Item>
          <Space>
            <Button type='primary' htmlType='submit'>Gửi</Button>
            <Button onClick={onClose}>Hủy</Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ReviewModal;
