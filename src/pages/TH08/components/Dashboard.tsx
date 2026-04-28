import { Row, Col, Card, Statistic, Timeline } from 'antd';
import {
  FireOutlined,
  CalendarOutlined,
  TrophyOutlined,
  LineChartOutlined,
} from '@ant-design/icons';
import ReactApexChart from 'react-apexcharts';
import moment from 'moment';


interface DashboardProps {
  workouts: any[];
  healthMetrics: any[];
  goals: any[];
}

const Dashboard: React.FC<DashboardProps> = ({ workouts, healthMetrics, goals }) => {
  const currentMonthWorkouts = workouts.filter((w) =>
    moment(w.date).isSame(moment(), 'month') && w.status === 'completed'
  );

  const totalWorkouts = currentMonthWorkouts.length;
  const totalCalories = currentMonthWorkouts.reduce((sum, w) => sum + (w.calories || 0), 0);

  const streak = 3;

  const completedGoals = goals.filter((g) => g.status === 'completed').length;
  const goalCompletion = goals.length ? Math.round((completedGoals / goals.length) * 100) : 0;

  const barChartOptions: any = {
    chart: { type: 'bar', height: 350 },
    xaxis: { categories: ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'] },
    colors: ['#1890ff'],
  };
  const barChartSeries = [{ name: 'Số buổi tập', data: [3, 4, 2, totalWorkouts] }];

  const sortedMetrics = [...healthMetrics].sort((a, b) => moment(a.date).valueOf() - moment(b.date).valueOf());
  const weightDates = sortedMetrics.map((m) => moment(m.date).format('DD/MM'));
  const weights = sortedMetrics.map((m) => m.weight);

  const lineChartOptions: any = {
    chart: { type: 'line', height: 350 },
    xaxis: { categories: weightDates },
    stroke: { curve: 'smooth' },
    colors: ['#52c41a'],
  };
  const lineChartSeries = [{ name: 'Cân nặng (kg)', data: weights }];

  const recentWorkouts = [...workouts]
    .sort((a, b) => moment(b.date).valueOf() - moment(a.date).valueOf())
    .slice(0, 5);

  return (
    <div style={{ overflowY: 'auto', maxHeight: 'calc(100vh - 240px)' }}>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <Statistic
              title="Tổng buổi tập (Tháng)"
              value={totalWorkouts}
              prefix={<CalendarOutlined style={{ color: '#1890ff' }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <Statistic
              title="Tổng calo đã đốt"
              value={totalCalories}
              suffix="kcal"
              prefix={<FireOutlined style={{ color: '#ff4d4f' }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <Statistic
              title="Streak (Ngày liên tiếp)"
              value={streak}
              prefix={<LineChartOutlined style={{ color: '#faad14' }} />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card bordered={false} style={{ borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <Statistic
              title="Mục tiêu hoàn thành"
              value={goalCompletion}
              suffix="%"
              prefix={<TrophyOutlined style={{ color: '#52c41a' }} />}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
        <Col xs={24} lg={16}>
          <Card title="Số buổi tập theo tuần" bordered={false} style={{ borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
            <ReactApexChart options={barChartOptions} series={barChartSeries} type="bar" height={300} />
          </Card>
          <Card title="Thay đổi cân nặng" bordered={false} style={{ borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', marginTop: '24px' }}>
            <ReactApexChart options={lineChartOptions} series={lineChartSeries} type="line" height={300} />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="5 buổi tập gần nhất" bordered={false} style={{ borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', height: '100%' }}>
            <Timeline>
              {recentWorkouts.map((w) => (
                <Timeline.Item key={w.id} color={w.status === 'completed' ? 'green' : 'red'}>
                  <p style={{ margin: 0 }}><strong>{moment(w.date).format('DD/MM/YYYY')}</strong> - {w.type}</p>
                  <p style={{ margin: 0, color: 'gray', fontSize: '12px' }}>{w.duration} phút • {w.calories} kcal</p>
                  {w.notes && <p style={{ margin: 0, fontStyle: 'italic', fontSize: '12px' }}>{w.notes}</p>}
                </Timeline.Item>
              ))}
              {recentWorkouts.length === 0 && <Timeline.Item>Chưa có dữ liệu</Timeline.Item>}
            </Timeline>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
