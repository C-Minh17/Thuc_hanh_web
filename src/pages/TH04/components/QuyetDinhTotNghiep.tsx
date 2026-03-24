import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, DatePicker, Select, Space, Popconfirm, message } from 'antd';
import { QuyetDinhService, SobaVanBangService, QuyetDinhTotNghiep as IQuyetDinh, SoVanBang as ISoVanBang } from '../services';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import moment from 'moment';

const QuyetDinhTotNghiep = () => {
  const [data, setData] = useState<IQuyetDinh[]>([]);
  const [soVanBangs, setSoVanBangs] = useState<ISoVanBang[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();

  const loadData = () => {
    setData(QuyetDinhService.getAll());
    setSoVanBangs(SobaVanBangService.getAll());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenModal = (record?: IQuyetDinh) => {
    if (record) {
      setEditingId(record.id);
      form.setFieldsValue({
        ...record,
        ngayBanHanh: record.ngayBanHanh ? moment(record.ngayBanHanh) : null,
      });
    } else {
      setEditingId(null);
      form.resetFields();
    }
    setIsModalVisible(true);
  };

  const handleFinish = (values: any) => {
    const submitData = {
      ...values,
      ngayBanHanh: values.ngayBanHanh ? values.ngayBanHanh.toISOString() : null,
    };

    if (editingId) {
      QuyetDinhService.update(editingId, submitData);
      message.success('Cập nhật thành công');
    } else {
      QuyetDinhService.add(submitData);
      message.success('Thêm mới thành công');
    }
    setIsModalVisible(false);
    loadData();
  };

  const handleDelete = (id: string) => {
    QuyetDinhService.delete(id);
    message.success('Xóa thành công');
    loadData();
  };

  const columns = [
    { title: 'Số QĐ', dataIndex: 'soQuyetDinh', key: 'soQuyetDinh' },
    { 
      title: 'Ngày ban hành', 
      dataIndex: 'ngayBanHanh', 
      key: 'ngayBanHanh',
      render: (val: string) => val ? moment(val).format('DD/MM/YYYY') : ''
    },
    { title: 'Trích yếu', dataIndex: 'trichYeu', key: 'trichYeu' },
    { 
      title: 'Sổ văn bằng (Năm)', 
      dataIndex: 'idSoVanBang', 
      key: 'idSoVanBang',
      render: (id: string) => {
        const book = soVanBangs.find(b => b.id === id);
        return book ? `${book.tenSo} (${book.nam})` : '';
      }
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: IQuyetDinh) => (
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
        title={editingId ? 'Cập nhật Quyết định' : 'Thêm mới Quyết định'}
        visible={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Form.Item name="soQuyetDinh" label="Số QĐ" rules={[{ required: true, message: 'Vui lòng nhập số QĐ!' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="ngayBanHanh" label="Ngày ban hành" rules={[{ required: true, message: 'Vui lòng chọn ngày ban hành!' }]}>
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
          </Form.Item>
          <Form.Item name="trichYeu" label="Trích yếu" rules={[{ required: true, message: 'Vui lòng nhập trích yếu!' }]}>
            <Input.TextArea rows={3} />
          </Form.Item>
          <Form.Item name="idSoVanBang" label="Sổ văn bằng" rules={[{ required: true, message: 'Vui lòng chọn sổ văn bằng!' }]}>
            <Select>
              {soVanBangs.map(book => (
                <Select.Option key={book.id} value={book.id}>
                  {book.tenSo} ({book.nam})
                </Select.Option>
              ))}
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

export default QuyetDinhTotNghiep;
