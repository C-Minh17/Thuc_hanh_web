import { useState } from 'react';
import { Row, Col, Card, Button, Progress, Modal, Form, Input, Select, DatePicker, InputNumber, Popconfirm, Tag, Segmented, Typography } from 'antd';
import { PlusOutlined, DeleteOutlined, CheckCircleOutlined, CloseCircleOutlined, ClockCircleOutlined } from '@ant-design/icons';
import moment from 'moment';

const { Option } = Select;
const { Text } = Typography;

interface GoalsProps {
  goals: any[];
  setGoals: React.Dispatch<React.SetStateAction<any[]>>;
}

const Goals: React.FC<GoalsProps> = ({ goals, setGoals }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [form] = Form.useForm();

  const showModal = () => {
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const handleAddGoal = () => {
    form.validateFields().then((values) => {
      const newGoal = {
        ...values,
        id: Date.now().toString(),
        deadline: values.deadline.format('YYYY-MM-DD'),
        currentValue: 0,
        status: 'in_progress',
      };
      setGoals([...goals, newGoal]);
      setIsModalVisible(false);
    });
  };

  const handleDelete = (id: string) => {
    setGoals(goals.filter((g) => g.id !== id));
  };

  const updateCurrentValue = (id: string, value: number) => {
    setGoals(
      goals.map((g) => {
        if (g.id === id) {
          const newCurrentValue = value;
          let status = g.status;
          if (newCurrentValue >= g.targetValue) {
            status = 'completed';
          }
          return { ...g, currentValue: newCurrentValue, status };
        }
        return g;
      })
    );
  };

  const updateStatus = (id: string, status: string) => {
    setGoals(goals.map((g) => (g.id === id ? { ...g, status } : g)));
  };

  const filteredGoals = goals.filter((g) => {
    if (filterStatus === 'All') return true;
    if (filterStatus === 'In Progress') return g.status === 'in_progress';
    if (filterStatus === 'Completed') return g.status === 'completed';
    if (filterStatus === 'Cancelled') return g.status === 'cancelled';
    return true;
  });

  const getStatusTag = (status: string) => {
    if (status === 'completed') return <Tag icon={<CheckCircleOutlined />} color="success">Đã đạt</Tag>;
    if (status === 'cancelled') return <Tag icon={<CloseCircleOutlined />} color="error">Đã hủy</Tag>;
    return <Tag icon={<ClockCircleOutlined />} color="processing">Đang thực hiện</Tag>;
  };

  const getTypeLabel = (type: string) => {
    const map: any = {
      weight_loss: 'Giảm cân',
      muscle_gain: 'Tăng cơ',
      endurance: 'Cải thiện sức bền',
      other: 'Khác'
    };
    return map[type] || type;
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
        <Segmented
          options={['All', 'In Progress', 'Completed', 'Cancelled']}
          value={filterStatus}
          onChange={(value) => setFilterStatus(value as string)}
        />
        <Button type="primary" icon={<PlusOutlined />} onClick={showModal}>
          Thêm mục tiêu
        </Button>
      </div>

      <Row gutter={[16, 16]}>
        {filteredGoals.map((goal) => {
          const percent = Math.min(Math.round((goal.currentValue / goal.targetValue) * 100), 100);
          return (
            <Col xs={24} sm={12} lg={8} key={goal.id}>
              <Card
                title={goal.name}
                extra={getStatusTag(goal.status)}
                actions={[
                  <Popconfirm title="Xóa mục tiêu này?" onConfirm={() => handleDelete(goal.id)}>
                    <DeleteOutlined key="delete" style={{ color: 'red' }} />
                  </Popconfirm>,
                  goal.status === 'in_progress' ? (
                    <Button type="link" size="small" onClick={() => updateStatus(goal.id, 'completed')}>Đạt</Button>
                  ) : null,
                  goal.status === 'in_progress' ? (
                    <Button type="link" size="small" danger onClick={() => updateStatus(goal.id, 'cancelled')}>Hủy</Button>
                  ) : null,
                ].filter(Boolean)}
                style={{ borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
              >
                <p><strong>Loại:</strong> {getTypeLabel(goal.type)}</p>
                <p><strong>Deadline:</strong> {moment(goal.deadline).format('DD/MM/YYYY')}</p>
                <div style={{ marginBottom: '12px' }}>
                  <strong>Tiến độ:</strong>
                  <div style={{ display: 'flex', alignItems: 'center', marginTop: '8px' }}>
                    <InputNumber
                      value={goal.currentValue}
                      onChange={(val) => updateCurrentValue(goal.id, val || 0)}
                      disabled={goal.status !== 'in_progress'}
                      style={{ width: '80px', marginRight: '8px' }}
                    />
                    <Text>/ {goal.targetValue}</Text>
                  </div>
                </div>
                <Progress percent={percent} status={percent >= 100 ? 'success' : 'active'} />
              </Card>
            </Col>
          );
        })}
        {filteredGoals.length === 0 && (
          <Col span={24}>
            <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>Chưa có mục tiêu nào.</div>
          </Col>
        )}
      </Row>

      <Modal
        title="Thêm mục tiêu mới"
        visible={isModalVisible}
        onCancel={handleCancel}
        onOk={handleAddGoal}
        okText="Thêm"
        cancelText="Hủy"
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Tên mục tiêu" rules={[{ required: true, message: 'Vui lòng nhập tên mục tiêu!' }]}>
            <Input placeholder="Vd: Giảm 2kg, Chạy 5km..." />
          </Form.Item>
          <Form.Item name="type" label="Loại mục tiêu" rules={[{ required: true, message: 'Vui lòng chọn loại!' }]}>
            <Select placeholder="Chọn loại mục tiêu">
              <Option value="weight_loss">Giảm cân</Option>
              <Option value="muscle_gain">Tăng cơ</Option>
              <Option value="endurance">Cải thiện sức bền</Option>
              <Option value="other">Khác</Option>
            </Select>
          </Form.Item>
          <Form.Item name="targetValue" label="Giá trị mục tiêu" rules={[{ required: true, message: 'Vui lòng nhập giá trị mục tiêu!' }]}>
            <InputNumber style={{ width: '100%' }} min={1} />
          </Form.Item>
          <Form.Item name="deadline" label="Deadline" rules={[{ required: true, message: 'Vui lòng chọn deadline!' }]}>
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Goals;
