import React from 'react';
import { Button, Card, Space, Table } from 'antd';
import { ColumnsType } from 'antd/lib/table';
import { Employee, EmployeeServiceTabProps, Service } from './types';
import { formatSchedule } from './helpers';

const EmployeeServiceTab: React.FC<EmployeeServiceTabProps> = ({
  employees,
  services,
  employeeRatings,
  onAddEmployee,
  onEditEmployee,
  onDeleteEmployee,
  onAddService,
  onEditService,
  onDeleteService,
  mode = 'both',
}) => {
  const showEmployees = mode === 'employees' || mode === 'both';
  const showServices = mode === 'services' || mode === 'both';

  const employeeColumns: ColumnsType<Employee> = [
    { title: 'Tên nhân viên', dataIndex: 'name', key: 'name' },
    { title: 'Giới hạn/ngày', dataIndex: 'maxCustomersPerDay', key: 'maxCustomersPerDay' },
    { title: 'Lịch làm việc', dataIndex: 'schedule', key: 'schedule', render: (schedule: Employee['schedule']) => formatSchedule(schedule) },
    {
      title: 'Đánh giá TB', key: 'avg', render: (_, record) => {
        const e = employeeRatings[record.id];
        if (!e || e.count === 0) return 'Chưa có';
        return `${(e.sum / e.count).toFixed(1)} / 5 (${e.count})`;
      }
    },
    {
      title: 'Hành động', key: 'action', render: (_, record) => (
        <Space>
          <Button type='link' onClick={() => onEditEmployee(record)}>Sửa</Button>
          <Button type='link' danger onClick={() => onDeleteEmployee(record.id)}>Xóa</Button>
        </Space>
      )
    },
  ];

  const serviceColumns: ColumnsType<Service> = [
    { title: 'Tên dịch vụ', dataIndex: 'name', key: 'name' },
    { title: 'Giá', dataIndex: 'price', key: 'price', render: (v) => `${v.toLocaleString()} đ` },
    { title: 'Thời gian (phút)', dataIndex: 'duration', key: 'duration' },
    {
      title: 'Hành động', key: 'action', render: (_, record) => (
        <Space>
          <Button type='link' onClick={() => onEditService(record)}>Sửa</Button>
          <Button type='link' danger onClick={() => onDeleteService(record.id)}>Xóa</Button>
        </Space>
      )
    },
  ];

  return (
    <>
      {showEmployees && (
        <Card title='Nhân viên' extra={<Button type='primary' onClick={onAddEmployee}>Thêm nhân viên</Button>} style={{ marginBottom: 16 }}>
          <Table dataSource={employees} columns={employeeColumns} rowKey='id' pagination={{ pageSize: 5 }} />
        </Card>
      )}
      {showServices && (
        <Card title='Dịch vụ' extra={<Button type='primary' onClick={onAddService}>Thêm dịch vụ</Button>}>
          <Table dataSource={services} columns={serviceColumns} rowKey='id' pagination={{ pageSize: 5 }} />
        </Card>
      )}
    </>
  );
};

export default EmployeeServiceTab;
