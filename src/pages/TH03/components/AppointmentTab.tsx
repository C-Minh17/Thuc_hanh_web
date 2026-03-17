import React from 'react';
import { Button, Card, Select, Space, Table, Rate } from 'antd';
import { ColumnsType } from 'antd/lib/table';
import { Appointment, AppointmentTabProps, AppointmentStatus } from './types';

const AppointmentTab: React.FC<AppointmentTabProps> = ({
  appointments,
  employees,
  services,
  onAddAppointment,
  onEditAppointment,
  onDeleteAppointment,
  onChangeStatus,
  onReview,
  onRespondReview,
}) => {
  const appointmentColumns: ColumnsType<Appointment> = [
    { title: 'Khách hàng', dataIndex: 'customerName', key: 'customerName' },
    { title: 'Dịch vụ', dataIndex: 'serviceId', key: 'serviceId', render: (id) => services.find((s) => s.id === id)?.name || 'Đã xóa' },
    { title: 'Nhân viên', dataIndex: 'employeeId', key: 'employeeId', render: (id) => employees.find((e) => e.id === id)?.name || 'Đã xóa' },
    { title: 'Ngày giờ', dataIndex: 'dateTime', key: 'dateTime', render: (value) => new Date(value).toLocaleString('vi-VN') },
    {
      title: 'Trạng thái', dataIndex: 'status', key: 'status', render: (_, record) => (
        <Select value={record.status} style={{ width: 140 }} onChange={(value: AppointmentStatus) => onChangeStatus(record.id, value)}>
          <Select.Option value='pending'>Chờ duyệt</Select.Option>
          <Select.Option value='confirmed'>Xác nhận</Select.Option>
          <Select.Option value='completed'>Hoàn thành</Select.Option>
          <Select.Option value='canceled'>Hủy</Select.Option>
        </Select>
      )
    },
    {
      title: 'Đánh giá', key: 'rating', render: (_, record) =>
        record.status === 'completed' ? (
          record.rating ? (
            <span><Rate disabled value={record.rating} /> ({record.rating})</span>
          ) : (
            <Button type='link' onClick={() => onReview(record)}>Đánh giá</Button>
          )
        ) : '---'
    },
    {
      title: 'Phản hồi nhân viên', key: 'response', render: (_, record) =>
        record.review ? (
          <div>
            <p>KH: {record.review}</p>
            {record.response ? <p>NV: {record.response}</p> : <em>Chưa phản hồi</em>}
            {!record.response && <Button size='small' onClick={() => {
              const content = window.prompt('Nhập phản hồi cho đánh giá:');
              if (content) onRespondReview(record.id, content);
            }}>Trả lời</Button>}
          </div>
        ) : '---'
    },
    {
      title: 'Hành động', key: 'action', render: (_, record) => (
        <Space>
          <Button type='link' onClick={() => onEditAppointment(record)}>Sửa</Button>
          <Button type='link' danger onClick={() => onDeleteAppointment(record.id)}>Xóa</Button>
        </Space>
      )
    },
  ];

  return (
    <Card title='Danh sách lịch hẹn' extra={<Button type='primary' onClick={onAddAppointment}>Đặt lịch</Button>}>
      <Table dataSource={appointments} columns={appointmentColumns} rowKey='id' pagination={{ pageSize: 6 }} />
    </Card>
  );
};

export default AppointmentTab;
