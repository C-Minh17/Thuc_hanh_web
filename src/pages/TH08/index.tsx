import { useState, useEffect } from 'react';
import { Tabs, Typography } from 'antd';
import {
  DashboardOutlined,
  CalendarOutlined,
  LineChartOutlined,
  BookOutlined,
} from '@ant-design/icons';
import Dashboard from '@/pages/TH08/components/Dashboard';
import WorkoutLog from '@/pages/TH08/components/WorkoutLog';
import HealthMetrics from '@/pages/TH08/components/HealthMetrics';
import Goals from '@/pages/TH08/components/Goals';
import ExerciseLibrary from '@/pages/TH08/components/ExerciseLibrary';

const { Title } = Typography;

const initialWorkouts = [
  { id: '1', date: '2023-10-25', type: 'Cardio', duration: 45, calories: 300, notes: 'Chạy bộ công viên', status: 'completed' },
  { id: '2', date: '2023-10-26', type: 'Strength', duration: 60, calories: 400, notes: 'Đẩy ngực, kéo xô', status: 'completed' },
  { id: '3', date: '2023-10-28', type: 'Yoga', duration: 30, calories: 150, notes: 'Giãn cơ', status: 'missed' },
];

const initialHealthMetrics = [
  { id: '1', date: '2023-10-25', weight: 70, height: 175, restingHeartRate: 65, sleepHours: 7.5 },
  { id: '2', date: '2023-10-26', weight: 69.8, height: 175, restingHeartRate: 64, sleepHours: 8 },
];

const initialGoals = [
  { id: '1', name: 'Giảm 2kg trong tháng', type: 'weight_loss', targetValue: 68, currentValue: 70, deadline: '2023-11-30', status: 'in_progress' },
  { id: '2', name: 'Chạy 5km dưới 30 phút', type: 'endurance', targetValue: 30, currentValue: 35, deadline: '2023-12-15', status: 'in_progress' },
];

const TH08 = () => {
  const [workouts, setWorkouts] = useState(initialWorkouts);
  const [healthMetrics, setHealthMetrics] = useState(initialHealthMetrics);
  const [goals, setGoals] = useState(initialGoals);
  useEffect(() => {
    const savedWorkouts = localStorage.getItem('th08_workouts');
    if (savedWorkouts) setWorkouts(JSON.parse(savedWorkouts));

    const savedMetrics = localStorage.getItem('th08_healthMetrics');
    if (savedMetrics) setHealthMetrics(JSON.parse(savedMetrics));

    const savedGoals = localStorage.getItem('th08_goals');
    if (savedGoals) setGoals(JSON.parse(savedGoals));
  }, []);

  useEffect(() => {
    localStorage.setItem('th08_workouts', JSON.stringify(workouts));
  }, [workouts]);

  useEffect(() => {
    localStorage.setItem('th08_healthMetrics', JSON.stringify(healthMetrics));
  }, [healthMetrics]);

  useEffect(() => {
    localStorage.setItem('th08_goals', JSON.stringify(goals));
  }, [goals]);

  return (
    <div style={{ padding: '24px', height: 'calc(100vh - 110px)', overflowY: 'auto' }}>
      <div style={{ background: '#fff', padding: '24px', borderRadius: '8px' }}>
        <Title level={2} style={{ marginBottom: '24px', textAlign: 'center', color: '#1890ff' }}>
          Ứng Dụng Theo Dõi Sức Khỏe & Thể Dục
        </Title>

        <Tabs defaultActiveKey="1">
          <Tabs.TabPane
            tab={<span><DashboardOutlined />Dashboard</span>}
            key="1"
          >
            <Dashboard workouts={workouts} healthMetrics={healthMetrics} goals={goals} />
          </Tabs.TabPane>
          <Tabs.TabPane
            tab={<span><CalendarOutlined />Nhật ký tập luyện</span>}
            key="2"
          >
            <WorkoutLog workouts={workouts} setWorkouts={setWorkouts} />
          </Tabs.TabPane>
          <Tabs.TabPane
            tab={<span><LineChartOutlined />Chỉ số sức khỏe</span>}
            key="3"
          >
            <HealthMetrics metrics={healthMetrics} setMetrics={setHealthMetrics} />
          </Tabs.TabPane>
          <Tabs.TabPane
            tab={<span>Quản lý mục tiêu</span>}
            key="4"
          >
            <Goals goals={goals} setGoals={setGoals} />
          </Tabs.TabPane>
          <Tabs.TabPane
            tab={<span><BookOutlined />Thư viện bài tập</span>}
            key="5"
          >
            <ExerciseLibrary />
          </Tabs.TabPane>
        </Tabs>
      </div>
    </div>
  );
};

export default TH08;
