import React from 'react';
import { Card, Rate, Table } from 'antd';
import { RatingTabProps } from './types';

const RatingTab: React.FC<RatingTabProps> = ({ appointments, employees, services }) => {
  return (
    <Card>
      <Table
        dataSource={appointments.filter((a) => a.status === 'completed' && a.review)}
        rowKey='id'
        pagination={{ pageSize: 6 }}
        columns={[
          { title: 'Khách hàng', dataIndex: 'customerName', key: 'customerName' },
          { title: 'Nhân viên', key: 'employee', render: (_, r) => employees.find((e) => e.id === r.employeeId)?.name || '---' },
          { title: 'Dịch vụ', key: 'service', render: (_, r) => services.find((s) => s.id === r.serviceId)?.name || '---' },
          { title: 'Đánh giá', key: 'rating', render: (_, r) => <Rate disabled value={r.rating} /> },
          { title: 'Nhận xét', dataIndex: 'review', key: 'review' },
          { title: 'Phản hồi', dataIndex: 'response', key: 'response', render: (value) => value || 'Chưa có' },
        ]}
      />
    </Card>
  );
};

export default RatingTab;
