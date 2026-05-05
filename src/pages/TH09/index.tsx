import { useState } from 'react';
import { Card, Tabs, Button, Typography } from 'antd';
import { PlusOutlined, AppstoreOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { useTaskData, Task } from './useTaskData';
import Dashboard from './components/Dashboard';
import KanbanBoard from './components/KanbanBoard';
import TaskList from './components/TaskList';
import TaskModal from './components/TaskModal';

const { Title } = Typography;
const { TabPane } = Tabs;

const TH09Page: React.FC = () => {
  const { tasks, addTask, updateTask, deleteTask, moveTask, stats } = useTaskData();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleOpenModal = (task?: Task) => {
    if (task) {
      setEditingTask(task);
    } else {
      setEditingTask(null);
    }
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setEditingTask(null);
  };

  const handleSaveTask = (values: any) => {
    if (editingTask) {
      updateTask(editingTask.id, values);
    } else {
      addTask(values);
    }
    handleCloseModal();
  };

  return (
    <div style={{ padding: '24px', minHeight: '100vh', background: '#f0f2f5' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <Title level={3} style={{ margin: 0 }}>Quản lý công việc cá nhân</Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()} size="large">
          Thêm công việc
        </Button>
      </div>

      <Dashboard stats={stats} />

      <Card bordered={false} style={{ borderRadius: 8, marginTop: 16 }}>
        <Tabs defaultActiveKey="kanban" size="large">
          <TabPane
            tab={
              <span>
                <AppstoreOutlined />
                Kanban Board
              </span>
            }
            key="kanban"
          >
            <KanbanBoard
              tasks={tasks}
              onMoveTask={moveTask}
              onEdit={handleOpenModal}
              onDelete={deleteTask}
            />
          </TabPane>
          <TabPane
            tab={
              <span>
                <UnorderedListOutlined />
                Danh sách
              </span>
            }
            key="list"
          >
            <TaskList
              tasks={tasks}
              onEdit={handleOpenModal}
              onDelete={deleteTask}
            />
          </TabPane>
        </Tabs>
      </Card>

      <TaskModal
        visible={isModalVisible}
        onCancel={handleCloseModal}
        onOk={handleSaveTask}
        editingTask={editingTask}
      />
    </div>
  );
};

export default TH09Page;
