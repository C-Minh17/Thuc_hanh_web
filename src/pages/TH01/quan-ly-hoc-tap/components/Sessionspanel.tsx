import React, { useState } from 'react';
import { Button, Table, Tag, Space, Popconfirm, Empty, Select } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { Subject, StudySession, formatDuration } from './Types';
import SessionModal from './Sessionmodal';

const { Option } = Select;

interface SessionsPanelProps {
  subjects: Subject[];
  sessions: StudySession[];
  onAdd: (session: StudySession) => void;
  onEdit: (session: StudySession) => void;
  onDelete: (sessionId: string) => void;
}

const SessionsPanel: React.FC<SessionsPanelProps> = ({
  subjects,
  sessions,
  onAdd,
  onEdit,
  onDelete,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSession, setEditingSession] = useState<StudySession | null>(null);
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState<string>('all');

  const subjectMapById = Object.fromEntries(subjects.map(subject => [subject.id, subject]));

  const openAddModal = () => {
    setEditingSession(null);
    setIsModalOpen(true);
  };

  const openEditModal = (session: StudySession) => {
    setEditingSession(session);
    setIsModalOpen(true);
  };

  const handleModalSubmit = (session: StudySession) => {
    editingSession ? onEdit(session) : onAdd(session);
    setIsModalOpen(false);
  };

  const filteredSessions = sessions
    .filter(session =>
      selectedSubjectFilter === 'all' || session.subjectId === selectedSubjectFilter
    )
    .sort((sessionA, sessionB) => dayjs(sessionB.date).unix() - dayjs(sessionA.date).unix());

  const columns = [
    {
      title: 'Môn học',
      dataIndex: 'subjectId',
      key: 'subjectId',
      render: (subjectId: string) => {
        const subject = subjectMapById[subjectId];
        return subject ? <Tag color="blue">{subject.name}</Tag> : '—';
      },
    },
    {
      title: 'Ngày giờ',
      dataIndex: 'date',
      key: 'date',
      render: (date: string) => dayjs(date).format('DD/MM/YYYY HH:mm'),
    },
    {
      title: 'Thời lượng',
      dataIndex: 'duration',
      key: 'duration',
      render: (duration: number) => formatDuration(duration),
    },
    {
      title: 'Nội dung',
      dataIndex: 'content',
      key: 'content',
      ellipsis: true,
      render: (content: string) => content || '—',
    },
    {
      title: 'Ghi chú',
      dataIndex: 'note',
      key: 'note',
      ellipsis: true,
      render: (note: string) => note || '—',
    },
    {
      title: 'Thao tác',
      key: 'actions',
      width: 130,
      render: (_: any, record: StudySession) => (
        <Space>
          <Button size="small" icon={<EditOutlined />} onClick={() => openEditModal(record)}>
            Sửa
          </Button>
          <Popconfirm
            title="Xóa buổi học này?"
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
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
        <Select
          value={selectedSubjectFilter}
          onChange={setSelectedSubjectFilter}
          style={{ width: 160 }}
          size="small"
        >
          <Option value="all">Tất cả môn</Option>
          {subjects.map(subject => (
            <Option key={subject.id} value={subject.id}>
              {subject.name}
            </Option>
          ))}
        </Select>
        <Button type="primary" icon={<PlusOutlined />} onClick={openAddModal}>
          Thêm buổi học
        </Button>
      </div>

      <Table
        dataSource={filteredSessions}
        columns={columns}
        rowKey="id"
        bordered
        size="small"
        pagination={{ pageSize: 10, showSizeChanger: false }}
        scroll={{ x: 700 }}
        locale={{ emptyText: <Empty description="Chưa có buổi học nào" /> }}
      />

      <SessionModal
        visible={isModalOpen}
        editingSession={editingSession}
        subjects={subjects}
        onSubmit={handleModalSubmit}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default SessionsPanel;