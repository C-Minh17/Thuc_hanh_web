import React from 'react';
import { Card, Row, Col, Statistic } from 'antd';
import { TeamOutlined, UserAddOutlined, CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import Chart from 'react-apexcharts';
import { useClubContext } from '../ClubContext';

const BaoCaoThongKe: React.FC = () => {
  const { clubs, registrations } = useClubContext();

  const totalClubs = clubs.length;
  const pendingRegs = registrations.filter(r => r.status === 'Pending').length;
  const approvedRegs = registrations.filter(r => r.status === 'Approved').length;
  const rejectedRegs = registrations.filter(r => r.status === 'Rejected').length;

  // Data for chart
  const categories = clubs.map(c => c.name);
  
  const pendingData = clubs.map(c => registrations.filter(r => r.clubId === c.id && r.status === 'Pending').length);
  const approvedData = clubs.map(c => registrations.filter(r => r.clubId === c.id && r.status === 'Approved').length);
  const rejectedData = clubs.map(c => registrations.filter(r => r.clubId === c.id && r.status === 'Rejected').length);

  const chartOptions: any = {
    chart: { type: 'bar', height: 400 },
    plotOptions: {
      bar: { horizontal: false, columnWidth: '55%', endingShape: 'rounded' },
    },
    dataLabels: { enabled: false },
    stroke: { show: true, width: 2, colors: ['transparent'] },
    xaxis: { categories },
    yaxis: { title: { text: 'Số lượng hồ sơ' } },
    fill: { opacity: 1 },
    tooltip: { y: { formatter: (val: number) => `${val} hồ sơ` } },
    colors: ['#faad14', '#52c41a', '#f5222d'],
  };

  const chartSeries = [
    { name: 'Đang đợi duyệt (Pending)', data: pendingData },
    { name: 'Đã duyệt (Approved)', data: approvedData },
    { name: 'Từ chối (Rejected)', data: rejectedData },
  ];

  return (
    <div>
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card bordered={false} style={{ background: '#f5f5f5', textAlign: 'center' }}>
            <Statistic title="Tổng số Câu lạc bộ" value={totalClubs} prefix={<TeamOutlined />} valueStyle={{ color: '#1890ff' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card bordered={false} style={{ background: '#f5f5f5', textAlign: 'center' }}>
            <Statistic title="Đơn đang chờ duyệt" value={pendingRegs} prefix={<UserAddOutlined />} valueStyle={{ color: '#faad14' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card bordered={false} style={{ background: '#f5f5f5', textAlign: 'center' }}>
            <Statistic title="Đơn đã được duyệt" value={approvedRegs} prefix={<CheckCircleOutlined />} valueStyle={{ color: '#52c41a' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card bordered={false} style={{ background: '#f5f5f5', textAlign: 'center' }}>
            <Statistic title="Đơn bị từ chối" value={rejectedRegs} prefix={<CloseCircleOutlined />} valueStyle={{ color: '#f5222d' }} />
          </Card>
        </Col>
      </Row>

      <Card title="Thống kê hồ sơ đăng ký theo từng Câu lạc bộ">
        {totalClubs > 0 ? (
          <Chart options={chartOptions} series={chartSeries} type="bar" height={400} />
        ) : (
          <div style={{ textAlign: 'center', padding: 50, color: '#999' }}>Chưa có câu lạc bộ để hiển thị biểu đồ.</div>
        )}
      </Card>
    </div>
  );
};

export default BaoCaoThongKe;
