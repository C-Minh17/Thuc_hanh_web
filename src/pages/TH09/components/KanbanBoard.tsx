import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { Card, Typography, Tag, Space } from 'antd';
import { ClockCircleOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import moment from 'moment';
import { Task, TaskStatus } from '../useTaskData';

const { Title, Text } = Typography;

interface KanbanBoardProps {
  tasks: Task[];
  onMoveTask: (sourceId: string, destinationStatus: TaskStatus, destinationIndex: number) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const COLUMNS: { id: TaskStatus; title: string; color: string }[] = [
  { id: 'Todo', title: 'Cần làm', color: '#ebecf0' },
  { id: 'In Progress', title: 'Đang làm', color: '#e6f7ff' },
  { id: 'Done', title: 'Hoàn thành', color: '#f6ffed' },
];

const KanbanBoard = ({ tasks, onMoveTask, onEdit, onDelete }: KanbanBoardProps) => {
  const onDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;

    if (!destination) {
      return;
    }

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    onMoveTask(draggableId, destination.droppableId as TaskStatus, destination.index);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'red';
      case 'Medium':
        return 'gold';
      case 'Low':
        return 'cyan';
      default:
        return 'default';
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', overflowX: 'auto', paddingBottom: '16px' }}>
        {COLUMNS.map((column) => {
          const columnTasks = tasks.filter((t) => t.status === column.id);

          return (
            <div
              key={column.id}
              style={{
                flex: 1,
                minWidth: '300px',
                background: column.color,
                borderRadius: '8px',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <Title level={5} style={{ margin: 0 }}>{column.title}</Title>
                <Tag color="default" style={{ borderRadius: '10px' }}>
                  {columnTasks.length}
                </Tag>
              </div>

              <Droppable droppableId={column.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    style={{
                      flexGrow: 1,
                      minHeight: '200px',
                      transition: 'background-color 0.2s ease',
                      backgroundColor: snapshot.isDraggingOver ? 'rgba(0,0,0,0.05)' : 'transparent',
                      borderRadius: '4px',
                    }}
                  >
                    {columnTasks.map((task, index) => (
                      <Draggable key={task.id} draggableId={task.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            style={{
                              userSelect: 'none',
                              marginBottom: '12px',
                              ...provided.draggableProps.style,
                            }}
                          >
                            <Card
                              size="small"
                              bordered={false}
                              style={{
                                borderRadius: '6px',
                                boxShadow: snapshot.isDragging
                                  ? '0 8px 16px rgba(0,0,0,0.1)'
                                  : '0 2px 4px rgba(0,0,0,0.05)',
                                cursor: 'grab',
                              }}
                              actions={[
                                <EditOutlined key="edit" onClick={() => onEdit(task)} />,
                                <DeleteOutlined key="delete" onClick={() => onDelete(task.id)} style={{ color: '#ff4d4f' }} />,
                              ]}
                            >
                              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                <Tag color={getPriorityColor(task.priority)}>{task.priority}</Tag>
                                <Space size={4}>
                                  <ClockCircleOutlined style={{ fontSize: 12, color: '#8c8c8c' }} />
                                  <Text type="secondary" style={{ fontSize: 12 }}>
                                    {moment(task.deadline).format('DD/MM/YYYY')}
                                  </Text>
                                </Space>
                              </div>

                              <Title level={5} style={{ margin: '0 0 8px 0', fontSize: '15px' }}>
                                {task.title}
                              </Title>

                              {task.tags && task.tags.length > 0 && (
                                <div style={{ marginTop: 8 }}>
                                  {task.tags.map((tag) => (
                                    <Tag key={tag} style={{ fontSize: 10, padding: '0 4px', marginBottom: 4 }}>
                                      {tag}
                                    </Tag>
                                  ))}
                                </div>
                              )}
                            </Card>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          );
        })}
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;
