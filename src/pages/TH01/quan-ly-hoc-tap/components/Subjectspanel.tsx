import React, { useState } from 'react';
import { Button, Table, Tag, Space, Popconfirm, Empty } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import SubjectModal from './Subjectmodal';
import { formatDuration, StudySession, Subject } from './Types';

interface SubjectsPanelProps {
  subjects: Subject[];
  sessions: StudySession[];
  onAdd: (subject: Subject) => void;
  onEdit: (subject: Subject) => void;
  onDelete: (subjectId: string) => void;
}

const SubjectsPanel: React.FC<SubjectsPanelProps> = ({
  subjects,
  sessions,
  onAdd,
  onEdit,
  onDelete,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);

  const openAddModal = () => {
    setEditingSubject(null);
    setIsModalOpen(true);
  };

  const openEditModal = (subject: Subject) => {
    setEditingSubject(subject);
    setIsModalOpen(true);
  };

  const handleModalSubmit = (subject: Subject) => {
    editingSubject ? onEdit(subject) : onAdd(subject);
    setIsModalOpen(false);
  };

  const getSessionCountBySubject = (subjectId: string) =>
    sessions.filter(session => session.subjectId === subjectId).length;

  const getTotalDurationBySubject = (subjectId: string) =>
    sessions
      .filter(session => session.subjectId === subjectId)
      .reduce((total, session) => total + session.duration, 0);

  const columns = [
    {
      title: 'Tên môn',
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => <Tag color="blue">{name}</Tag>,
    },
    {
      title: 'Số buổi học',
      key: 'sessionCount',
      render: (_: any, record: Subject) => getSessionCountBySubject(record.id),
    },
    {
      title: 'Tổng thời gian',
      key: 'totalDuration',
      render: (_: any, record: Subject) => formatDuration(getTotalDurationBySubject(record.id)),
    },
    {
      title: 'Thao tác',
      key: 'actions',
      render: (_: any, record: Subject) => (
        <Space>
          <Button size="small" icon={<EditOutlined />} onClick={() => openEditModal(record)}>
            Sửa
          </Button>
          <Popconfirm
            title="Xóa môn học? Lịch học liên quan cũng sẽ bị xóa."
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
          Thêm môn
        </Button>
      </div>

      <Table
        dataSource={subjects}
        columns={columns}
        rowKey="id"
        bordered
        size="small"
        pagination={false}
        locale={{ emptyText: <Empty description="Chưa có môn học nào" /> }}
      />

      <SubjectModal
        visible={isModalOpen}
        editingSubject={editingSubject}
        onSubmit={handleModalSubmit}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default SubjectsPanel;