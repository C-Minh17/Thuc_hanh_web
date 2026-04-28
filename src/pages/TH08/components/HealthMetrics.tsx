import React, { useState } from 'react';
import { Table, Button, Space, Modal, Form, DatePicker, InputNumber, Popconfirm, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import moment from 'moment';

interface HealthMetricsProps {
  metrics: any[];
  setMetrics: React.Dispatch<React.SetStateAction<any[]>>;
}

const calculateBMI = (weight: number, heightCm: number): number => {
  if (!weight || !heightCm) return 0;
  const heightM = heightCm / 100;
  return parseFloat((weight / (heightM * heightM)).toFixed(2));
};

const getBMICategory = (bmi: number) => {
  if (bmi < 18.5) return { label: 'Thiếu cân', color: 'blue' };
  if (bmi <= 24.9) return { label: 'Bình thường', color: 'green' };
  if (bmi <= 29.9) return { label: 'Thừa cân', color: 'gold' };
  return { label: 'Béo phì', color: 'red' };
};

const HealthMetrics: React.FC<HealthMetricsProps> = ({ metrics, setMetrics }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingMetric, setEditingMetric] = useState<any>(null);
  const [form] = Form.useForm();

  const showModal = (record?: any) => {
    if (record) {
      setEditingMetric(record);
      form.setFieldsValue({
        ...record,
        date: moment(record.date),
      });
    } else {
      setEditingMetric(null);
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
      const newMetric = {
        ...values,
        id: editingMetric ? editingMetric.id : Date.now().toString(),
        date: values.date.format('YYYY-MM-DD'),
      };

      if (editingMetric) {
        setMetrics(metrics.map((m) => (m.id === editingMetric.id ? newMetric : m)));
      } else {
        setMetrics([...metrics, newMetric]);
      }

      setIsModalVisible(false);
      form.resetFields();
    });
  };

  const handleDelete = (id: string) => {
    setMetrics(metrics.filter((m) => m.id !== id));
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
      title: 'Cân nặng (kg)',
      dataIndex: 'weight',
      key: 'weight',
    },
    {
      title: 'Chiều cao (cm)',
      dataIndex: 'height',
      key: 'height',
    },
    {
      title: 'BMI',
      key: 'bmi',
      render: (_: any, record: any) => {
        const bmi = calculateBMI(record.weight, record.height);
        const category = getBMICategory(bmi);
        return (
          <Space>
            <span>{bmi}</span>
            <Tag color={category.color}>{category.label}</Tag>
          </Space>
        );
      },
    },
    {
      title: 'Nhịp tim lúc nghỉ (bpm)',
      dataIndex: 'restingHeartRate',
      key: 'restingHeartRate',
    },
    {
      title: 'Giờ ngủ',
      dataIndex: 'sleepHours',
      key: 'sleepHours',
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
      <div style={{ marginBottom: '16px', textAlign: 'right' }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => showModal()}>
          Thêm chỉ số
        </Button>
      </div>

      <Table columns={columns} dataSource={metrics} rowKey="id" pagination={{ pageSize: 10 }} />

      <Modal
        title={editingMetric ? 'Sửa chỉ số' : 'Thêm chỉ số'}
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="date" label="Ngày" rules={[{ required: true, message: 'Vui lòng chọn ngày!' }]}>
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
          </Form.Item>
          <Form.Item name="weight" label="Cân nặng (kg)" rules={[{ required: true, message: 'Vui lòng nhập cân nặng!' }]}>
            <InputNumber style={{ width: '100%' }} min={1} step={0.1} />
          </Form.Item>
          <Form.Item name="height" label="Chiều cao (cm)" rules={[{ required: true, message: 'Vui lòng nhập chiều cao!' }]}>
            <InputNumber style={{ width: '100%' }} min={1} />
          </Form.Item>
          <Form.Item name="restingHeartRate" label="Nhịp tim lúc nghỉ (bpm)">
            <InputNumber style={{ width: '100%' }} min={30} max={200} />
          </Form.Item>
          <Form.Item name="sleepHours" label="Giờ ngủ">
            <InputNumber style={{ width: '100%' }} min={0} max={24} step={0.1} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default HealthMetrics;
