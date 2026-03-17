import React from 'react';
import { Card, Col, Divider, Row, Statistic } from 'antd';
import { StatsTabProps } from './types';

const StatsTab: React.FC<StatsTabProps> = ({ stats }) => {
  return (
    <>
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}><Statistic title='Tổng lịch hẹn' value={stats.total} /></Col>
        <Col span={6}><Statistic title='Chờ duyệt' value={stats.pending} /></Col>
        <Col span={6}><Statistic title='Xác nhận' value={stats.confirmed} /></Col>
        <Col span={6}><Statistic title='Hoàn thành' value={stats.completed} /></Col>
      </Row>
      <Card title='Lịch hẹn theo ngày' style={{ marginBottom: 16 }}>
        {Object.entries(stats.byDay).map(([date, count]) => <div key={date}>{date}: {count}</div>)}
      </Card>
      <Card title='Lịch hẹn theo tháng' style={{ marginBottom: 16 }}>
        {Object.entries(stats.byMonth).map(([month, count]) => <div key={month}>{month}: {count}</div>)}
      </Card>
      <Divider />
      <Card title='Doanh thu theo dịch vụ' style={{ marginBottom: 16 }}>
        {Object.entries(stats.revenueByService).map(([name, revenue]) => <div key={name}>{name}: {revenue.toLocaleString()} đ</div>)}
      </Card>
      <Card title='Doanh thu theo nhân viên'>
        {Object.entries(stats.revenueByEmployee).map(([name, revenue]) => <div key={name}>{name}: {revenue.toLocaleString()} đ</div>)}
      </Card>
    </>
  );
};

export default StatsTab;
