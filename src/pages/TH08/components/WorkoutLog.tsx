import React, { useState } from 'react';
import { Table, Button, Space, Modal, Form, Input, Select, DatePicker, InputNumber, Popconfirm, Tag, Row, Col } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import moment from 'moment';

const { Option } = Select;
const { RangePicker } = DatePicker;

interface WorkoutLogProps {
  workouts: any[];
  setWorkouts: React.Dispatch<React.SetStateAction<any[]>>;
}

const WorkoutLog: React.FC<WorkoutLogProps> = ({ workouts, setWorkouts }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState<any>(null);
  const [form] = Form.useForm();

  const [searchText, setSearchText] = useState('');
  const [filterType, setFilterType] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<any>(null);

  const filteredWorkouts = workouts.filter((w) => {
    const matchesSearch = w.notes?.toLowerCase().includes(searchText.toLowerCase());
    const matchesType = filterType ? w.type === filterType : true;
    const matchesDate = dateRange
      ? moment(w.date).isBetween(dateRange[0], dateRange[1], 'day', '[]')
      : true;
    return matchesSearch && matchesType && matchesDate;
  });

  const showModal = (record?: any) => {
    if (record) {
      setEditingWorkout(record);
      form.setFieldsValue({
        ...record,
        date: moment(record.date),
      });
    } else {
      setEditingWorkout(null);
      form.resetFields();
    }
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  const handleOk = () => {
    form.validateFields().then((values) => {
      const newWorkout = {
        ...values,
        id: editingWorkout ? editingWorkout.id : Date.now().toString(),
        date: values.date.format('YYYY-MM-DD'),
      };

      if (editingWorkout) {
        setWorkouts(workouts.map((w) => (w.id === editingWorkout.id ? newWorkout : w)));
      } else {
        setWorkouts([...workouts, newWorkout]);
      }

      setIsModalVisible(false);
      form.resetFields();
    });
  };

  const handleDelete = (id: string) => {
    setWorkouts(workouts.filter((w) => w.id !== id));
  };

  const columns = [
    {
      title: 'Ngày',
      dataIndex: 'date',
      key: 'date',
      render: (text: string) => moment(text).format('DD/MM/YYYY'),
      sorter: (a: any, b: any) => moment(a.date).valueOf() - moment(b.date).valueOf(),
    },
    {
      title: 'Loại bài tập',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => {
        let color = 'blue';
        if (type === 'Cardio') color = 'cyan';
        if (type === 'Strength') color = 'volcano';
        if (type === 'Yoga') color = 'green';
        if (type === 'HIIT') color = 'magenta';
        return <Tag color={color}>{type}</Tag>;
      },
    },
    {
      title: 'Thời lượng (phút)',
      dataIndex: 'duration',
      key: 'duration',
    },
    {
      title: 'Calo đốt',
      dataIndex: 'calories',
      key: 'calories',
    },
    {
      title: 'Ghi chú',
      dataIndex: 'notes',
      key: 'notes',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'completed' ? 'success' : 'error'}>
          {status === 'completed' ? 'Hoàn thành' : 'Bỏ lỡ'}
        </Tag>
      ),
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: any) => (
        <Space size="middle">
          <Button type="text" icon={<EditOutlined />} onClick={() => showModal(record)} />
          <Popconfirm title="Bạn có chắc chắn muốn xóa?" onConfirm={() => handleDelete(record.id)}>
            <Button type="text" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Row gutter={[16, 16]} style={{ marginBottom: '16px' }}>
        <Col xs={24} md={8}>
          <Input
            placeholder="Tìm kiếm theo ghi chú..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </Col>
        <Col xs={24} md={6}>
          <Select
            placeholder="Lọc theo loại"
            style={{ width: '100%' }}
            allowClear
            onChange={(value) => setFilterType(value)}
          >
            <Option value="Cardio">Cardio</Option>
            <Option value="Strength">Strength</Option>
            <Option value="Yoga">Yoga</Option>
            <Option value="HIIT">HIIT</Option>
            <Option value="Other">Other</Option>
          </Select>
        </Col>
        <Col xs={24} md={6}>
          <RangePicker style={{ width: '100%' }} onChange={(dates) => setDateRange(dates)} />
        </Col>
        <Col xs={24} md={4} style={{ textAlign: 'right' }}>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => showModal()}>
            Thêm buổi tập
          </Button>
        </Col>
      </Row>

      <Table columns={columns} dataSource={filteredWorkouts} rowKey="id" pagination={{ pageSize: 10 }} />

      <Modal
        title={editingWorkout ? 'Sửa buổi tập' : 'Thêm buổi tập'}
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="date" label="Ngày tập" rules={[{ required: true, message: 'Vui lòng chọn ngày!' }]}>
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
          </Form.Item>
          <Form.Item name="type" label="Loại bài tập" rules={[{ required: true, message: 'Vui lòng chọn loại bài tập!' }]}>
            <Select>
              <Option value="Cardio">Cardio</Option>
              <Option value="Strength">Strength</Option>
              <Option value="Yoga">Yoga</Option>
              <Option value="HIIT">HIIT</Option>
              <Option value="Other">Other</Option>
            </Select>
          </Form.Item>
          <Form.Item name="duration" label="Thời lượng (phút)" rules={[{ required: true, message: 'Vui lòng nhập thời lượng!' }]}>
            <InputNumber style={{ width: '100%' }} min={1} />
          </Form.Item>
          <Form.Item name="calories" label="Calo đốt (kcal)" rules={[{ required: true, message: 'Vui lòng nhập lượng calo!' }]}>
            <InputNumber style={{ width: '100%' }} min={1} />
          </Form.Item>
          <Form.Item name="status" label="Trạng thái" rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}>
            <Select>
              <Option value="completed">Hoàn thành</Option>
              <Option value="missed">Bỏ lỡ</Option>
            </Select>
          </Form.Item>
          <Form.Item name="notes" label="Ghi chú">
            <Input.TextArea rows={3} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default WorkoutLog;
