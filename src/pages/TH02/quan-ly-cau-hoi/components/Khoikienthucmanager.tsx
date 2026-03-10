import React, { useState } from 'react';
import {
  Table, Button, Modal, Form, Input, Space, Popconfirm, Typography, Card, Tag, message
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, BookOutlined } from '@ant-design/icons';
import { KhoiKienThuc } from './types';
import { useApp } from './Appcontext';

const { Title } = Typography;

const KhoiKienThucManager: React.FC = () => {
  const { state, addKhoiKienThuc, updateKhoiKienThuc, deleteKhoiKienThuc } = useApp();
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [editItem, setEditItem] = useState<KhoiKienThuc | null>(null);
  const [form] = Form.useForm();

  const openAdd = () => {
    setEditItem(null);
    form.resetFields();
    setModalVisible(true);
  };

  const openEdit = (item: KhoiKienThuc) => {
    setEditItem(item);
    form.setFieldsValue(item);
    setModalVisible(true);
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      if (editItem) {
        updateKhoiKienThuc(editItem.id, values);
        message.success('Cập nhật khối kiến thức thành công!');
      } else {
        addKhoiKienThuc(values);
        message.success('Thêm khối kiến thức thành công!');
      }
      setModalVisible(false);
      form.resetFields();
    } catch { }
  };

  const handleDelete = (id: string) => {
    deleteKhoiKienThuc(id);
    message.success('Xóa khối kiến thức thành công!');
  };

  const columns = [
    {
      title: 'Mã khối',
      dataIndex: 'ma',
      key: 'ma',
      width: 120,
      render: (text: string) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: 'Tên khối kiến thức',
      dataIndex: 'ten',
      key: 'ten',
      render: (text: string) => <strong>{text}</strong>,
    },
    {
      title: 'Mô tả',
      dataIndex: 'moTa',
      key: 'moTa',
      render: (text: string) => text || <span style={{ color: '#ccc' }}>—</span>,
    },
    {
      title: 'Số câu hỏi',
      key: 'soCauHoi',
      width: 120,
      render: (_: any, record: KhoiKienThuc) => {
        const count = state.cauHois.filter(c => c.khoiKienThucId === record.id).length;
        return <Tag color={count > 0 ? 'green' : 'default'}>{count} câu</Tag>;
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 120,
      render: (_: any, record: KhoiKienThuc) => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => openEdit(record)} />
          <Popconfirm
            title="Bạn có chắc muốn xóa khối kiến thức này?"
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
            <BookOutlined style={{ color: '#1890ff' }} />
            <Title level={4} style={{ margin: 0 }}>Danh mục khối kiến thức</Title>
          </Space>
        }
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={openAdd}>
            Thêm khối kiến thức
          </Button>
        }
      >
        <Table
          dataSource={state.khoiKienThucs}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          bordered
          size="middle"
        />
      </Card>

      <Modal
        title={editItem ? 'Chỉnh sửa khối kiến thức' : 'Thêm khối kiến thức mới'}
        visible={modalVisible}
        onOk={handleOk}
        onCancel={() => setModalVisible(false)}
        okText={editItem ? 'Cập nhật' : 'Thêm'}
        cancelText="Hủy"
        width={500}
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item name="ma" label="Mã khối" rules={[{ required: true, message: 'Vui lòng nhập mã khối!' }]}>
            <Input placeholder="VD: TQ, CD, UD..." />
          </Form.Item>
          <Form.Item name="ten" label="Tên khối kiến thức" rules={[{ required: true, message: 'Vui lòng nhập tên khối!' }]}>
            <Input placeholder="VD: Tổng quan, Chuyên sâu..." />
          </Form.Item>
          <Form.Item name="moTa" label="Mô tả">
            <Input.TextArea rows={3} placeholder="Mô tả ngắn về khối kiến thức..." />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default KhoiKienThucManager;