import React, { useState } from 'react';
import { Segmented, Typography } from 'antd';
import { BookOutlined, CalendarOutlined, AimOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';
import { MonthlyGoal, StudySession, Subject, useLocalStorage } from './components/Types';
import SubjectsPanel from './components/Subjectspanel';
import SessionsPanel from './components/Sessionspanel';
import GoalsPanel from './components/Goalspanel';

const { Text, Title } = Typography;

const DEFAULT_SUBJECTS: Subject[] = [
  { id: 'toan', name: 'Toán' },
  { id: 'van', name: 'Văn' },
  { id: 'anh', name: 'Tiếng Anh' },
  { id: 'khoahoc', name: 'Khoa học' },
  { id: 'congnge', name: 'Công nghệ' },
];

type TabKey = 'subjects' | 'sessions' | 'goals';

const StudyTracker: React.FC = () => {
  const [subjectList, setSubjectList] = useLocalStorage<Subject[]>('st_subjects', DEFAULT_SUBJECTS);
  const [sessionList, setSessionList] = useLocalStorage<StudySession[]>('st_sessions', []);
  const [goalList, setGoalList] = useLocalStorage<MonthlyGoal[]>('st_goals', []);
  const [activeTab, setActiveTab] = useState<TabKey>('subjects');

  const handleAddSubject = (newSubject: Subject) =>
    setSubjectList(prevList => [...prevList, newSubject]);

  const handleEditSubject = (updatedSubject: Subject) =>
    setSubjectList(prevList =>
      prevList.map(subject => (subject.id === updatedSubject.id ? updatedSubject : subject))
    );

  const handleDeleteSubject = (subjectId: string) => {
    setSubjectList(prevList => prevList.filter(subject => subject.id !== subjectId));
    setSessionList(prevList => prevList.filter(session => session.subjectId !== subjectId));
    setGoalList(prevList => prevList.filter(goal => goal.subjectId !== subjectId));
  };

  const handleAddSession = (newSession: StudySession) =>
    setSessionList(prevList => [...prevList, newSession]);

  const handleEditSession = (updatedSession: StudySession) =>
    setSessionList(prevList =>
      prevList.map(session => (session.id === updatedSession.id ? updatedSession : session))
    );

  const handleDeleteSession = (sessionId: string) =>
    setSessionList(prevList => prevList.filter(session => session.id !== sessionId));

  const handleSaveGoal = (updatedGoal: MonthlyGoal) =>
    setGoalList(prevList =>
      prevList.find(goal => goal.id === updatedGoal.id)
        ? prevList.map(goal => (goal.id === updatedGoal.id ? updatedGoal : goal))
        : [...prevList, updatedGoal]
    );

  const handleDeleteGoal = (goalId: string) =>
    setGoalList(prevList => prevList.filter(goal => goal.id !== goalId));

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Title level={4} style={{ margin: 0 }}>Quản lý học tập</Title>
        <Text type="secondary" style={{ fontSize: 13 }}>
          {dayjs().format('DD/MM/YYYY')}
        </Text>
      </div>

      <Segmented
        value={activeTab}
        onChange={value => setActiveTab(value as TabKey)}
        options={[
          { label: 'Môn học', value: 'subjects', icon: <BookOutlined /> },
          { label: 'Lịch học', value: 'sessions', icon: <CalendarOutlined /> },
          { label: 'Mục tiêu', value: 'goals', icon: <AimOutlined /> },
        ]}
        style={{ marginBottom: 16 }}
      />

      {activeTab === 'subjects' && (
        <SubjectsPanel
          subjects={subjectList}
          sessions={sessionList}
          onAdd={handleAddSubject}
          onEdit={handleEditSubject}
          onDelete={handleDeleteSubject}
        />
      )}

      {activeTab === 'sessions' && (
        <SessionsPanel
          subjects={subjectList}
          sessions={sessionList}
          onAdd={handleAddSession}
          onEdit={handleEditSession}
          onDelete={handleDeleteSession}
        />
      )}

      {activeTab === 'goals' && (
        <GoalsPanel
          subjects={subjectList}
          sessions={sessionList}
          goals={goalList}
          onSave={handleSaveGoal}
          onDelete={handleDeleteGoal}
        />
      )}
    </div>
  );
};

export default StudyTracker;