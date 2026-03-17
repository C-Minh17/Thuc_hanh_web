import React from 'react';
import { Button, Form, Input, InputNumber, Modal, Select, Space, TimePicker } from 'antd';
import moment from 'moment';
import { Employee, ScheduleEntry } from './types';
import { DAYS } from './constants';

type EmployeeModalProps = {
  visible: boolean;
  onClose: () => void;
  onSave: (employee: Employee) => void;
  editingEmployee: Employee | null;
};

const EmployeeModal: React.FC<EmployeeModalProps> = ({ visible, onClose, onSave, editingEmployee }) => {
  const [form] = Form.useForm();

  React.useEffect(() => {
    if (visible) {
      if (editingEmployee) {
        form.setFieldsValue({
          name: editingEmployee.name,
          maxCustomersPerDay: editingEmployee.maxCustomersPerDay,
          schedule: editingEmployee.schedule.map((s) => ({
            ...s,
            start: s.start ? moment(s.start, 'HH:mm') : undefined,
            end: s.end ? moment(s.end, 'HH:mm') : undefined,
          })),
        });
      } else {
        form.resetFields();
        form.setFieldsValue({
          schedule: [{ day: 1, start: moment('09:00', 'HH:mm'), end: moment('17:00', 'HH:mm') }],
        });
      }
    }
  }, [visible, editingEmployee, form]);

  const onFinish = (values: any) => {
    const schedule: ScheduleEntry[] = (values.schedule || []).map((item: any) => ({
      day: item.day,
      start: item.start.format('HH:mm'),
      end: item.end.format('HH:mm'),
    }));

    onSave({
      id: editingEmployee?.id || `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name: values.name,
      maxCustomersPerDay: values.maxCustomersPerDay,
      schedule,
    });
    onClose();
  };

  return (
    <Modal
      width={700}
      title={editingEmployee ? 'Sửa nhân viên' : 'Thêm nhân viên'}
      visible={visible}
      onCancel={onClose}
      footer={null}
      destroyOnClose
    >
      <Form form={form} layout='vertical' onFinish={onFinish}>
        <Form.Item name='name' label='Tên nhân viên' rules={[{ required: true, message: 'Vui lòng nhập tên' }]}>
          <Input />
        </Form.Item>
        <Form.Item name='maxCustomersPerDay' label='Giới hạn khách/ngày' rules={[{ required: true, message: 'Vui lòng nhập số khách' }]}>
          <InputNumber min={1} style={{ width: '100%' }} />
        </Form.Item>

        <Form.List name='schedule'>
          {(fields, { add, remove }) => (
            <>
              {fields.map((field) => (
                <Space key={field.key} align='baseline' style={{ display: 'flex', marginBottom: 8 }}>
                  <Form.Item {...field} name={[field.name, 'day']} fieldKey={[field.key, 'day']} rules={[{ required: true }]}>
                    <Select style={{ width: 120 }} placeholder='Ngày'>
                      {DAYS.map((d) => (
                        <Select.Option key={d.value} value={d.value}>{d.label}</Select.Option>
                      ))}
                    </Select>
                  </Form.Item>
                  <Form.Item {...field} name={[field.name, 'start']} fieldKey={[field.key, 'start']} rules={[{ required: true, message: 'Vui lòng chọn giờ bắt đầu' }]}>
                    <TimePicker format='HH:mm' style={{ width: 140 }} placeholder='Bắt đầu' />
                  </Form.Item>
                  <Form.Item {...field} name={[field.name, 'end']} fieldKey={[field.key, 'end']} rules={[{ required: true, message: 'Vui lòng chọn giờ kết thúc' }]}>
                    <TimePicker format='HH:mm' style={{ width: 140 }} placeholder='Kết thúc' />
                  </Form.Item>
                  <Button onClick={() => remove(field.name)} danger>Xóa</Button>
                </Space>
              ))}
              <Form.Item>
                <Button type='dashed' block onClick={() => add()}>Thêm lịch</Button>
              </Form.Item>
            </>
          )}
        </Form.List>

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

export default EmployeeModal;
