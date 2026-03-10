import React, { useState } from 'react';
import {
  Table, Button, Modal, Form, Input, InputNumber, Space, Popconfirm,
  Typography, Card, Tag, message, Badge
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, ReadOutlined } from '@ant-design/icons';
import { MonHoc } from './types';
import { useApp } from './Appcontext';

const { Title } = Typography;

const MonHocManager: React.FC = () => {
  const { state, addMonHoc, updateMonHoc, deleteMonHoc } = useApp();
  const [modalVisible, setModalVisible] = useState(false);
  const [editItem, setEditItem] = useState<MonHoc | null>(null);
  const [form] = Form.useForm();

  const openAdd = () => {
    setEditItem(null);
    form.resetFields();
    setModalVisible(true);
  };

  const openEdit = (item: MonHoc) => {
    setEditItem(item);
    form.setFieldsValue(item);
    setModalVisible(true);
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      if (editItem) {
        updateMonHoc(editItem.id, values);
        message.success('Cập nhật môn học thành công!');
      } else {
        addMonHoc(values);
        message.success('Thêm môn học thành công!');
      }
      setModalVisible(false);
      form.resetFields();
    } catch { }
  };

  const handleDelete = (id: string) => {
    deleteMonHoc(id);
    message.success('Xóa môn học thành công!');
  };

  const creditColors: Record<number, string> = { 1: 'cyan', 2: 'blue', 3: 'geekblue', 4: 'purple', 5: 'magenta' };

  const columns = [
    {
      title: 'Mã môn',
      dataIndex: 'maMon',
      key: 'maMon',
      width: 120,
      render: (text: string) => <Tag color="orange" style={{ fontWeight: 600 }}>{text}</Tag>,
    },
    {
      title: 'Tên môn học',
      dataIndex: 'tenMon',
      key: 'tenMon',
      render: (text: string) => <strong>{text}</strong>,
    },
    {
      title: 'Số tín chỉ',
      dataIndex: 'soTinChi',
      key: 'soTinChi',
      width: 110,
      render: (val: number) => (
        <Tag color={creditColors[val] || 'default'}>{val} tín chỉ</Tag>
      ),
    },
    {
      title: 'Mô tả',
      dataIndex: 'moTa',
      key: 'moTa',
      render: (text: string) => text || <span style={{ color: '#ccc' }}>—</span>,
    },
    {
      title: 'Câu hỏi',
      key: 'soCauHoi',
      width: 100,
      render: (_: any, record: MonHoc) => {
        const count = state.cauHois.filter(c => c.monHocId === record.id).length;
        return <Badge count={count} style={{ backgroundColor: count > 0 ? '#52c41a' : '#d9d9d9' }} />;
      },
    },
    {
      title: 'Đề thi',
      key: 'soDeThi',
      width: 100,
      render: (_: any, record: MonHoc) => {
        const count = state.deThis.filter(d => d.monHocId === record.id).length;
        return <Badge count={count} style={{ backgroundColor: count > 0 ? '#1890ff' : '#d9d9d9' }} />;
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 120,
      render: (_: any, record: MonHoc) => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => openEdit(record)} />
          <Popconfirm
            title="Bạn có chắc muốn xóa môn học này?"
            onConfirm={() => handleDelete(record.id)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Button type="link" size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Card
        title={
          <Space>
            <ReadOutlined style={{ color: '#fa8c16' }} />
            <Title level={4} style={{ margin: 0 }}>Danh mục môn học</Title>
          </Space>
        }
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={openAdd}>
            Thêm môn học
          </Button>
        }
      >
        <Table
          dataSource={state.monHocs}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          bordered
          size="middle"
        />
      </Card>

      <Modal
        title={editItem ? 'Chỉnh sửa môn học' : 'Thêm môn học mới'}
        visible={modalVisible}
        onOk={handleOk}
        onCancel={() => setModalVisible(false)}
        okText={editItem ? 'Cập nhật' : 'Thêm'}
        cancelText="Hủy"
        width={500}
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item name="maMon" label="Mã môn học" rules={[{ required: true, message: 'Vui lòng nhập mã môn!' }]}>
            <Input placeholder="VD: KTLT, CSDL..." />
          </Form.Item>
          <Form.Item name="tenMon" label="Tên môn học" rules={[{ required: true, message: 'Vui lòng nhập tên môn!' }]}>
            <Input placeholder="VD: Kỹ thuật lập trình..." />
          </Form.Item>
          <Form.Item name="soTinChi" label="Số tín chỉ" rules={[{ required: true, message: 'Vui lòng nhập số tín chỉ!' }]}>
            <InputNumber min={1} max={10} style={{ width: '100%' }} placeholder="Nhập số tín chỉ" />
          </Form.Item>
          <Form.Item name="moTa" label="Mô tả">
            <Input.TextArea rows={3} placeholder="Mô tả ngắn về môn học..." />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default MonHocManager;