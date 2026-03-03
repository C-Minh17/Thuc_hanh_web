import React, { useState } from 'react';
import { Button, Table, Tag, Space, Popconfirm, Empty, Progress } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { Subject, StudySession, MonthlyGoal, formatDuration } from './Types';
import GoalModal from './Goalmodal';

interface GoalsPanelProps {
  subjects: Subject[];
  sessions: StudySession[];
  goals: MonthlyGoal[];
  onSave: (goal: MonthlyGoal) => void;
  onDelete: (goalId: string) => void;
}

const GoalsPanel: React.FC<GoalsPanelProps> = ({
  subjects,
  sessions,
  goals,
  onSave,
  onDelete,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<MonthlyGoal | null>(null);

  const currentMonth = dayjs().format('YYYY-MM');
  const currentMonthGoals = goals.filter(goal => goal.month === currentMonth);
  const currentMonthSessions = sessions.filter(session =>
    session.date.startsWith(currentMonth)
  );
  const subjectMapById = Object.fromEntries(subjects.map(subject => [subject.id, subject]));

  const getActualMinutesBySubject = (subjectId: string): number => {
    if (subjectId === 'total') {
      return currentMonthSessions.reduce((total, session) => total + session.duration, 0);
    }
    return currentMonthSessions
      .filter(session => session.subjectId === subjectId)
      .reduce((total, session) => total + session.duration, 0);
  };

  const openAddModal = () => {
    setEditingGoal(null);
    setIsModalOpen(true);
  };

  const openEditModal = (goal: MonthlyGoal) => {
    setEditingGoal(goal);
    setIsModalOpen(true);
  };

  const handleModalSubmit = (goal: MonthlyGoal) => {
    const duplicateGoal = goals.find(
      existingGoal =>
        existingGoal.subjectId === goal.subjectId &&
        existingGoal.month === goal.month &&
        existingGoal.id !== goal.id
    );
    onSave(duplicateGoal ? { ...goal, id: duplicateGoal.id } : goal);
    setIsModalOpen(false);
  };

  const columns = [
    {
      title: 'Môn / Loại',
      dataIndex: 'subjectId',
      key: 'subjectId',
      render: (subjectId: string) => {
        if (subjectId === 'total') return <Tag color="blue">Tổng thời lượng</Tag>;
        const subject = subjectMapById[subjectId];
        return subject ? <Tag color="blue">{subject.name}</Tag> : '—';
      },
    },
    {
      title: 'Mục tiêu',
      dataIndex: 'targetMinutes',
      key: 'targetMinutes',
      render: (targetMinutes: number) => formatDuration(targetMinutes),
    },
    {
      title: 'Đã học',
      key: 'actualMinutes',
      render: (_: any, record: MonthlyGoal) =>
        formatDuration(getActualMinutesBySubject(record.subjectId)),
    },
    {
      title: 'Tiến độ',
      key: 'progressPercent',
      render: (_: any, record: MonthlyGoal) => {
        const actualMinutes = getActualMinutesBySubject(record.subjectId);
        const progressPercent = Math.min(
          100,
          Math.round((actualMinutes / record.targetMinutes) * 100)
        );
        return (
          <div style={{ minWidth: 120 }}>
            <Progress
              percent={progressPercent}
              size="small"
              status={actualMinutes >= record.targetMinutes ? 'success' : 'active'}
            />
          </div>
        );
      },
    },
    {
      title: 'Trạng thái',
      key: 'status',
      render: (_: any, record: MonthlyGoal) => {
        const actualMinutes = getActualMinutesBySubject(record.subjectId);
        const isAchieved = actualMinutes >= record.targetMinutes;
        return (
          <Tag color={isAchieved ? 'success' : 'default'}>
            {isAchieved
              ? 'Đạt mục tiêu'
              : `Còn ${formatDuration(record.targetMinutes - actualMinutes)}`}
          </Tag>
        );
      },
    },
    {
      title: 'Thao tác',
      key: 'actions',
      width: 130,
      render: (_: any, record: MonthlyGoal) => (
        <Space>
          <Button size="small" icon={<EditOutlined />} onClick={() => openEditModal(record)}>
            Sửa
          </Button>
          <Popconfirm
            title="Xóa mục tiêu này?"
            onConfirm={() => onDelete(record.id)}
            okText="Xóa"
            cancelText="Hủy"
            okButtonProps={{ danger: true }}
          >
            <Button size="small" icon={<DeleteOutlined />} danger>
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={openAddModal}>
          Đặt mục tiêu
        </Button>
      </div>

      <Table
        dataSource={currentMonthGoals}
        columns={columns}
        rowKey="id"
        bordered
        size="small"
        pagination={false}
        scroll={{ x: 700 }}
        locale={{
          emptyText: (
            <Empty
              description={`Chưa có mục tiêu nào cho tháng ${dayjs().format('MM/YYYY')}`}
            />
          ),
        }}
      />

      <GoalModal
        visible={isModalOpen}
        editingGoal={editingGoal}
        subjects={subjects}
        currentMonth={currentMonth}
        onSubmit={handleModalSubmit}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default GoalsPanel;