import { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Space, Popconfirm, message } from 'antd';
import { SobaVanBangService, SoVanBang as ISoVanBang } from '../services';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

const SoVanBang = () => {
  const [data, setData] = useState<ISoVanBang[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();

  const loadData = () => {
    setData(SobaVanBangService.getAll());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenModal = (record?: ISoVanBang) => {
    if (record) {
      setEditingId(record.id);
      form.setFieldsValue(record);
    } else {
      setEditingId(null);
      form.resetFields();
    }
    setIsModalVisible(true);
  };

  const handleFinish = (values: any) => {
    if (editingId) {
      SobaVanBangService.update(editingId, values);
      message.success('Cập nhật thành công');
    } else {
      const exists = data.find(d => d.nam === values.nam);
      if (exists) {
        message.error('Năm này đã có sổ văn bằng!');
        return;
      }
      SobaVanBangService.add(values);
      message.success('Thêm mới thành công');
    }
    setIsModalVisible(false);
    loadData();
  };

  const handleDelete = (id: string) => {
    SobaVanBangService.delete(id);
    message.success('Xóa thành công');
    loadData();
  };

  const columns = [
    { title: 'Năm', dataIndex: 'nam', key: 'nam' },
    { title: 'Tên Sổ', dataIndex: 'tenSo', key: 'tenSo' },
    { title: 'Số lượng đã cấp', dataIndex: 'soHienTai', key: 'soHienTai' },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: ISoVanBang) => (
        <Space size="middle">
          <Button type="primary" icon={<EditOutlined />} onClick={() => handleOpenModal(record)} />
          <Popconfirm title="Bạn có chắc muốn xóa?" onConfirm={() => handleDelete(record.id)}>
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
          Thêm mới
        </Button>
      </div>
      <Table columns={columns} dataSource={data} rowKey="id" />

      <Modal
        title={editingId ? 'Cập nhật Sổ văn bằng' : 'Thêm mới Sổ văn bằng'}
        visible={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item name="nam" label="Năm" rules={[{ required: true, message: 'Vui lòng nhập năm!' }]}>
            <InputNumber style={{ width: '100%' }} min={1900} max={2100} />
          </Form.Item>
          <Form.Item name="tenSo" label="Tên Sổ" rules={[{ required: true, message: 'Vui lòng nhập tên sổ!' }]}>
            <Input />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" style={{ width: '100%' }}>
              Lưu lại
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default SoVanBang;
