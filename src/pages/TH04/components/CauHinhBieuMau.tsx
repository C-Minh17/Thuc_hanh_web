import { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, Select, Space, Popconfirm, message } from 'antd';
import { CauHinhService, CauHinhBieuMau as ICauHinh } from '../services';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

const CauHinhBieuMau = () => {
  const [data, setData] = useState<ICauHinh[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();

  const loadData = () => {
    setData(CauHinhService.getAll());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenModal = (record?: ICauHinh) => {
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
      CauHinhService.update(editingId, values);
      message.success('Cập nhật thành công');
    } else {
      CauHinhService.add(values);
      message.success('Thêm mới thành công');
    }
    setIsModalVisible(false);
    loadData();
  };

  const handleDelete = (id: string) => {
    CauHinhService.delete(id);
    message.success('Xóa thành công');
    loadData();
  };

  const columns = [
    { title: 'Tên trường', dataIndex: 'tenTruong', key: 'tenTruong' },
    {
      title: 'Kiểu dữ liệu',
      dataIndex: 'kieuDuLieu',
      key: 'kieuDuLieu',
      render: (val: string) => {
        const colorMap: any = { String: 'blue', Number: 'green', Date: 'orange' };
        return <span style={{ color: colorMap[val], fontWeight: 'bold' }}>{val}</span>;
      }
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: ICauHinh) => (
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
        title={editingId ? 'Cập nhật cấu hình biểu mẫu' : 'Thêm mới cấu hình biểu mẫu'}
        visible={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item name="tenTruong" label="Tên trường (vd: Nơi sinh, Dân tộc)" rules={[{ required: true, message: 'Vui lòng nhập tên trường!' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="kieuDuLieu" label="Kiểu dữ liệu" rules={[{ required: true, message: 'Vui lòng chọn kiểu dữ liệu!' }]}>
            <Select>
              <Select.Option value="String">String (Văn bản)</Select.Option>
              <Select.Option value="Number">Number (Số)</Select.Option>
              <Select.Option value="Date">Date (Ngày tháng)</Select.Option>
            </Select>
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

export default CauHinhBieuMau;
