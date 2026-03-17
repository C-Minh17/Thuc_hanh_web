import React from 'react';
import { Button, DatePicker, Form, Input, Modal, Select, Space } from 'antd';
import moment from 'moment';
import { Appointment, Employee, Service } from './types';

type AppointmentModalProps = {
  visible: boolean;
  onClose: () => void;
  onSave: (appointment: Appointment) => void;
  editingAppointment: Appointment | null;
  employees: Employee[];
  services: Service[];
};

const AppointmentModal: React.FC<AppointmentModalProps> = ({ visible, onClose, onSave, editingAppointment, employees, services }) => {
  const [form] = Form.useForm();

  React.useEffect(() => {
    if (visible) {
      if (editingAppointment) {
        form.setFieldsValue({
          customerName: editingAppointment.customerName,
          serviceId: editingAppointment.serviceId,
          employeeId: editingAppointment.employeeId,
          dateTime: editingAppointment.dateTime ? moment(editingAppointment.dateTime) : undefined,
          status: editingAppointment.status,
        });
      } else {
        form.resetFields();
        form.setFieldsValue({ status: 'pending' });
      }
    }
  }, [visible, editingAppointment, form]);

  const onFinish = (values: any) => {
    onSave({
      id: editingAppointment?.id || `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      customerName: values.customerName,
      serviceId: values.serviceId,
      employeeId: values.employeeId,
      dateTime: values.dateTime.toISOString(),
      status: values.status || 'pending',
      rating: editingAppointment?.rating,
      review: editingAppointment?.review,
      response: editingAppointment?.response,
    });
    onClose();
  };

  return (
    <Modal
      width={620}
      title={editingAppointment ? 'Sửa lịch hẹn' : 'Đặt lịch hẹn'}
      visible={visible}
      onCancel={onClose}
      footer={null}
      destroyOnClose
    >
      <Form form={form} layout='vertical' onFinish={onFinish}>
        <Form.Item name='customerName' label='Tên khách hàng' rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name='serviceId' label='Dịch vụ' rules={[{ required: true }]}>
          <Select placeholder='Chọn dịch vụ'>
            {services.map((s) => <Select.Option key={s.id} value={s.id}>{s.name}</Select.Option>)}
          </Select>
        </Form.Item>
        <Form.Item name='employeeId' label='Nhân viên' rules={[{ required: true }]}>
          <Select placeholder='Chọn nhân viên'>
            {employees.map((e) => <Select.Option key={e.id} value={e.id}>{e.name}</Select.Option>)}
          </Select>
        </Form.Item>
        <Form.Item name='dateTime' label='Ngày giờ' rules={[{ required: true }]}>
          <DatePicker showTime format='DD/MM/YYYY HH:mm' />
        </Form.Item>
        <Form.Item name='status' label='Trạng thái' initialValue='pending'>
          <Select>
            <Select.Option value='pending'>Chờ duyệt</Select.Option>
            <Select.Option value='confirmed'>Xác nhận</Select.Option>
            <Select.Option value='completed'>Hoàn thành</Select.Option>
            <Select.Option value='canceled'>Hủy</Select.Option>
          </Select>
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

export default AppointmentModal;
