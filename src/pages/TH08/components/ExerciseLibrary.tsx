import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Button, Input, Select, Tag, Modal, Form, Popconfirm, InputNumber } from 'antd';
import { SearchOutlined, PlusOutlined, EditOutlined, DeleteOutlined, InfoCircleOutlined } from '@ant-design/icons';

const { Option } = Select;
const { Meta } = Card;

const initialExercises = [
  { id: '1', name: 'Push-up', muscleGroup: 'Chest', difficulty: 'Dễ', description: 'Bài tập cơ ngực cơ bản.', caloriesPerHour: 400, instructions: '1. Nằm sấp...\n2. Đẩy người lên...' },
  { id: '2', name: 'Squat', muscleGroup: 'Legs', difficulty: 'Trung bình', description: 'Bài tập đùi và mông.', caloriesPerHour: 500, instructions: '1. Đứng thẳng...\n2. Hạ người xuống...' },
  { id: '3', name: 'Pull-up', muscleGroup: 'Back', difficulty: 'Khó', description: 'Kéo xô với xà đơn.', caloriesPerHour: 450, instructions: '1. Nắm xà...\n2. Kéo người lên...' },
];

const difficultyColors: any = {
  'Dễ': 'success',
  'Trung bình': 'warning',
  'Khó': 'error',
};

const ExerciseLibrary: React.FC = () => {
  const [exercises, setExercises] = useState(initialExercises);
  const [searchText, setSearchText] = useState('');
  const [filterMuscle, setFilterMuscle] = useState<string | null>(null);
  const [filterDifficulty, setFilterDifficulty] = useState<string | null>(null);

  const [isFormModalVisible, setIsFormModalVisible] = useState(false);
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
  const [editingExercise, setEditingExercise] = useState<any>(null);
  const [viewingExercise, setViewingExercise] = useState<any>(null);

  const [form] = Form.useForm();

  useEffect(() => {
    const saved = localStorage.getItem('th08_exercises');
    if (saved) setExercises(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('th08_exercises', JSON.stringify(exercises));
  }, [exercises]);

  const filteredExercises = exercises.filter((ex) => {
    const matchesSearch = ex.name.toLowerCase().includes(searchText.toLowerCase());
    const matchesMuscle = filterMuscle ? ex.muscleGroup === filterMuscle : true;
    const matchesDifficulty = filterDifficulty ? ex.difficulty === filterDifficulty : true;
    return matchesSearch && matchesMuscle && matchesDifficulty;
  });

  const showFormModal = (record?: any) => {
    if (record) {
      setEditingExercise(record);
      form.setFieldsValue(record);
    } else {
      setEditingExercise(null);
      form.resetFields();
    }
    setIsFormModalVisible(true);
  };

  const handleFormOk = () => {
    form.validateFields().then((values) => {
      if (editingExercise) {
        setExercises(exercises.map((ex) => (ex.id === editingExercise.id ? { ...ex, ...values } : ex)));
      } else {
        setExercises([...exercises, { ...values, id: Date.now().toString() }]);
      }
      setIsFormModalVisible(false);
    });
  };

  const handleDelete = (id: string) => {
    setExercises(exercises.filter((ex) => ex.id !== id));
  };

  const showDetailModal = (record: any) => {
    setViewingExercise(record);
    setIsDetailModalVisible(true);
  };

  return (
    <div>
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col xs={24} md={8}>
          <Input
            placeholder="Tìm kiếm bài tập..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </Col>
        <Col xs={24} md={5}>
          <Select placeholder="Nhóm cơ" style={{ width: '100%' }} allowClear onChange={(val) => setFilterMuscle(val)}>
            {['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Full Body'].map((m) => (
              <Option key={m} value={m}>{m}</Option>
            ))}
          </Select>
        </Col>
        <Col xs={24} md={5}>
          <Select placeholder="Độ khó" style={{ width: '100%' }} allowClear onChange={(val) => setFilterDifficulty(val)}>
            {['Dễ', 'Trung bình', 'Khó'].map((d) => (
              <Option key={d} value={d}>{d}</Option>
            ))}
          </Select>
        </Col>
        <Col xs={24} md={6} style={{ textAlign: 'right' }}>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => showFormModal()}>
            Thêm bài tập
          </Button>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        {filteredExercises.map((ex) => (
          <Col xs={24} sm={12} md={8} key={ex.id}>
            <Card
              hoverable
              style={{ borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
              actions={[
                <InfoCircleOutlined key="info" onClick={() => showDetailModal(ex)} />,
                <EditOutlined key="edit" onClick={() => showFormModal(ex)} />,
                <Popconfirm key="delete" title="Bạn muốn xóa bài tập này?" onConfirm={() => handleDelete(ex.id)}>
                  <DeleteOutlined style={{ color: 'red' }} />
                </Popconfirm>,
              ]}
            >
              <Meta
                title={
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '150px' }}>{ex.name}</span>
                    <Tag color={difficultyColors[ex.difficulty]}>{ex.difficulty}</Tag>
                  </div>
                }
                description={
                  <div>
                    <p style={{ margin: '8px 0 0' }}><strong>Nhóm cơ:</strong> {ex.muscleGroup}</p>
                    <p style={{ margin: 0 }}><strong>Calo/giờ:</strong> {ex.caloriesPerHour} kcal</p>
                    <p style={{ margin: '8px 0 0', color: 'gray', height: '44px', overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                      {ex.description}
                    </p>
                  </div>
                }
              />
            </Card>
          </Col>
        ))}
        {filteredExercises.length === 0 && (
          <Col span={24}>
            <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>Chưa có bài tập nào.</div>
          </Col>
        )}
      </Row>

      <Modal
        title={editingExercise ? 'Sửa bài tập' : 'Thêm bài tập'}
        visible={isFormModalVisible}
        onOk={handleFormOk}
        onCancel={() => setIsFormModalVisible(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Tên bài tập" rules={[{ required: true, message: 'Nhập tên bài tập!' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="muscleGroup" label="Nhóm cơ" rules={[{ required: true, message: 'Chọn nhóm cơ!' }]}>
            <Select>
              {['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Full Body'].map((m) => (
                <Option key={m} value={m}>{m}</Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="difficulty" label="Độ khó" rules={[{ required: true, message: 'Chọn độ khó!' }]}>
            <Select>
              {['Dễ', 'Trung bình', 'Khó'].map((d) => (
                <Option key={d} value={d}>{d}</Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="caloriesPerHour" label="Calo đốt (kcal/giờ)" rules={[{ required: true }]}>
            <InputNumber style={{ width: '100%' }} min={1} />
          </Form.Item>
          <Form.Item name="description" label="Mô tả ngắn">
            <Input.TextArea rows={2} />
          </Form.Item>
          <Form.Item name="instructions" label="Hướng dẫn thực hiện">
            <Input.TextArea rows={4} />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title={`Chi tiết: ${viewingExercise?.name}`}
        visible={isDetailModalVisible}
        footer={[<Button key="close" onClick={() => setIsDetailModalVisible(false)}>Đóng</Button>]}
        onCancel={() => setIsDetailModalVisible(false)}
      >
        {viewingExercise && (
          <div>
            <p><strong>Nhóm cơ:</strong> {viewingExercise.muscleGroup}</p>
            <p><strong>Độ khó:</strong> <Tag color={difficultyColors[viewingExercise.difficulty]}>{viewingExercise.difficulty}</Tag></p>
            <p><strong>Calo đốt trung bình:</strong> {viewingExercise.caloriesPerHour} kcal/giờ</p>
            <p><strong>Mô tả:</strong> {viewingExercise.description}</p>
            <div style={{ marginTop: '16px', background: '#f5f5f5', padding: '12px', borderRadius: '4px' }}>
              <strong>Hướng dẫn thực hiện:</strong>
              <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit', margin: '8px 0 0' }}>
                {viewingExercise.instructions || 'Chưa có hướng dẫn cụ thể.'}
              </pre>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ExerciseLibrary;
