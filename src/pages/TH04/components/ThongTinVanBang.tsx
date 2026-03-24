import { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, DatePicker, Select, InputNumber, Space, Popconfirm, message } from 'antd';
import { VanBangService, CauHinhService, QuyetDinhService, ThongTinVanBang, CauHinhBieuMau, QuyetDinhTotNghiep } from '../services';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import moment from 'moment';

const ThongTinVanBangComp = () => {
  const [data, setData] = useState<ThongTinVanBang[]>([]);
  const [cauHinhs, setCauHinhs] = useState<CauHinhBieuMau[]>([]);
  const [quyetDinhs, setQuyetDinhs] = useState<QuyetDinhTotNghiep[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();

  const loadData = () => {
    setData(VanBangService.getAll());
    setCauHinhs(CauHinhService.getAll());
    setQuyetDinhs(QuyetDinhService.getAll());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenModal = (record?: ThongTinVanBang) => {
    if (record) {
      setEditingId(record.id);

      const dynamicFieldsMoment: any = {};
      if (record.dynamicFields) {
        Object.keys(record.dynamicFields).forEach(key => {
          const config = cauHinhs.find(c => c.id === key);
          if (config && config.kieuDuLieu === 'Date' && record.dynamicFields[key]) {
            dynamicFieldsMoment[`dynamic_${key}`] = moment(record.dynamicFields[key]);
          } else {
            dynamicFieldsMoment[`dynamic_${key}`] = record.dynamicFields[key];
          }
        });
      }

      form.setFieldsValue({
        ...record,
        ngaySinh: record.ngaySinh ? moment(record.ngaySinh) : null,
        ...dynamicFieldsMoment
      });
    } else {
      setEditingId(null);
      form.resetFields();
    }
    setIsModalVisible(true);
  };

  const handleFinish = (values: any) => {
    const dynamicFields: any = {};
    cauHinhs.forEach(c => {
      const key = `dynamic_${c.id}`;
      if (values[key] !== undefined) {
        if (c.kieuDuLieu === 'Date' && values[key]) {
          dynamicFields[c.id] = values[key].toISOString();
        } else {
          dynamicFields[c.id] = values[key];
        }
      }
    });

    const submitData = {
      soHieuVanBang: values.soHieuVanBang,
      maSinhVien: values.maSinhVien,
      hoTen: values.hoTen,
      ngaySinh: values.ngaySinh ? values.ngaySinh.toISOString() : null,
      idQuyetDinh: values.idQuyetDinh,
      dynamicFields
    };

    if (editingId) {
      VanBangService.update(editingId, submitData);
      message.success('Cập nhật thành công');
    } else {
      try {
        VanBangService.add(submitData);
        message.success('Thêm mới thành công');
      } catch (err: any) {
        message.error(err.message || 'Lỗi thêm mới');
        return;
      }
    }
    setIsModalVisible(false);
    loadData();
  };

  const handleDelete = (id: string) => {
    VanBangService.delete(id);
    message.success('Xóa thành công');
    loadData();
  };

  const dynamicColumns = cauHinhs.map(c => ({
    title: c.tenTruong,
    key: `dynamic_${c.id}`,
    render: (_: any, record: ThongTinVanBang) => {
      const val = record.dynamicFields ? record.dynamicFields[c.id] : '';
      if (!val) return '';
      if (c.kieuDuLieu === 'Date') return moment(val).format('DD/MM/YYYY');
      return val;
    }
  }));

  const columns = [
    { title: 'Số vào sổ', dataIndex: 'soVaoSo', key: 'soVaoSo', width: 100 },
    { title: 'Số hiệu VB', dataIndex: 'soHieuVanBang', key: 'soHieuVanBang' },
    { title: 'MSV', dataIndex: 'maSinhVien', key: 'maSinhVien' },
    { title: 'Họ và tên', dataIndex: 'hoTen', key: 'hoTen' },
    {
      title: 'Ngày sinh',
      dataIndex: 'ngaySinh',
      key: 'ngaySinh',
      render: (val: string) => val ? moment(val).format('DD/MM/YYYY') : ''
    },
    ...dynamicColumns,
    {
      title: 'Thao tác',
      key: 'action',
      fixed: 'right' as const,
      width: 120,
      render: (_: any, record: ThongTinVanBang) => (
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
      <Table columns={columns} dataSource={data} rowKey="id" scroll={{ x: 1200 }} />

      <Modal
        title={editingId ? 'Cập nhật Văn bằng' : 'Thêm mới Văn bằng'}
        visible={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
        width={700}
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
            <Form.Item name="idQuyetDinh" label="Quyết định tốt nghiệp" rules={[{ required: true, message: 'Vui lòng chọn quyết định!' }]}>
              <Select>
                {quyetDinhs.map(q => (
                  <Select.Option key={q.id} value={q.id}>
                    Số {q.soQuyetDinh} - {q.trichYeu}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item name="soHieuVanBang" label="Số hiệu văn bằng" rules={[{ required: true, message: 'Bắt buộc!' }]}>
              <Input />
            </Form.Item>
            <Form.Item name="maSinhVien" label="Mã sinh viên" rules={[{ required: true, message: 'Bắt buộc!' }]}>
              <Input />
            </Form.Item>
            <Form.Item name="hoTen" label="Họ Tên" rules={[{ required: true, message: 'Bắt buộc!' }]}>
              <Input />
            </Form.Item>
            <Form.Item name="ngaySinh" label="Ngày sinh" rules={[{ required: true, message: 'Bắt buộc!' }]}>
              <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
            </Form.Item>
          </div>

          {cauHinhs.length > 0 && <h4 style={{ marginTop: 16 }}>Thông tin mở rộng (Cấu hình)</h4>}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
            {cauHinhs.map(c => {
              const name = `dynamic_${c.id}`;
              let inputNode = <Input />;
              if (c.kieuDuLieu === 'Number') inputNode = <InputNumber style={{ width: '100%' }} />;
              if (c.kieuDuLieu === 'Date') inputNode = <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />;

              return (
                <Form.Item key={name} name={name} label={c.tenTruong}>
                  {inputNode}
                </Form.Item>
              );
            })}
          </div>

          <Form.Item style={{ marginTop: 16 }}>
            <Button type="primary" htmlType="submit" style={{ width: '100%' }}>
              Lưu lại
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ThongTinVanBangComp;
