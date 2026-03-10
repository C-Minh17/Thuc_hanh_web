import React, { useState } from 'react';
import {
  Table, Button, Modal, Form, Input, Select, Space, Popconfirm,
  Typography, Card, Tag, message, Row, Col
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, QuestionCircleOutlined, SearchOutlined, FilterOutlined } from '@ant-design/icons';
import { useApp } from './Appcontext';
import { CauHoi, DifficultyLevel } from './types';

const { Title } = Typography;
const { Option } = Select;
const { TextArea } = Input;

const DIFFICULTY_COLORS: Record<DifficultyLevel, string> = {
  'Dễ': 'green',
  'Trung bình': 'blue',
  'Khó': 'orange',
  'Rất khó': 'red',
};

const DIFFICULTIES: DifficultyLevel[] = ['Dễ', 'Trung bình', 'Khó', 'Rất khó'];

const CauHoiManager: React.FC = () => {
  const { state, addCauHoi, updateCauHoi, deleteCauHoi } = useApp();
  const [modalVisible, setModalVisible] = useState(false);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [viewItem, setViewItem] = useState<CauHoi | null>(null);
  const [editItem, setEditItem] = useState<CauHoi | null>(null);
  const [form] = Form.useForm();

  const [filterMonHoc, setFilterMonHoc] = useState<string>('');
  const [filterMucDo, setFilterMucDo] = useState<string>('');
  const [filterKhoi, setFilterKhoi] = useState<string>('');
  const [searchText, setSearchText] = useState<string>('');

  const getMonHocName = (id: string) => state.monHocs.find(m => m.id === id)?.tenMon || id;
  const getKhoiName = (id: string) => state.khoiKienThucs.find(k => k.id === id)?.ten || id;

  const nextMaCauHoi = () => {
    const nums = state.cauHois.map(c => parseInt(c.maCauHoi.replace('CH', ''), 10)).filter(n => !isNaN(n));
    const max = nums.length > 0 ? Math.max(...nums) : 0;
    return `CH${String(max + 1).padStart(3, '0')}`;
  };

  const openAdd = () => {
    setEditItem(null);
    form.resetFields();
    form.setFieldsValue({ maCauHoi: nextMaCauHoi(), ngayTao: new Date().toISOString().split('T')[0] });
    setModalVisible(true);
  };

  const openEdit = (item: CauHoi) => {
    setEditItem(item);
    form.setFieldsValue(item);
    setModalVisible(true);
  };

  const openView = (item: CauHoi) => {
    setViewItem(item);
    setViewModalVisible(true);
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      if (editItem) {
        updateCauHoi(editItem.id, values);
        message.success('Cập nhật câu hỏi thành công!');
      } else {
        addCauHoi({ ...values, ngayTao: new Date().toISOString().split('T')[0] });
        message.success('Thêm câu hỏi thành công!');
      }
      setModalVisible(false);
      form.resetFields();
    } catch { }
  };

  const handleDelete = (id: string) => {
    deleteCauHoi(id);
    message.success('Xóa câu hỏi thành công!');
  };

  const filteredData = state.cauHois.filter(c => {
    if (filterMonHoc && c.monHocId !== filterMonHoc) return false;
    if (filterMucDo && c.mucDo !== filterMucDo) return false;
    if (filterKhoi && c.khoiKienThucId !== filterKhoi) return false;
    if (searchText && !c.noiDung.toLowerCase().includes(searchText.toLowerCase()) && !c.maCauHoi.toLowerCase().includes(searchText.toLowerCase())) return false;
    return true;
  });

  const columns = [
    {
      title: 'Mã câu hỏi',
      dataIndex: 'maCauHoi',
      key: 'maCauHoi',
      width: 110,
      render: (text: string) => <Tag color="purple" style={{ fontWeight: 600 }}>{text}</Tag>,
    },
    {
      title: 'Nội dung câu hỏi',
      dataIndex: 'noiDung',
      key: 'noiDung',
      render: (text: string, record: CauHoi) => (
        <a onClick={() => openView(record)} style={{ color: '#1890ff' }}>
          {text.length > 80 ? text.substring(0, 80) + '...' : text}
        </a>
      ),
    },
    {
      title: 'Môn học',
      dataIndex: 'monHocId',
      key: 'monHocId',
      width: 160,
      render: (id: string) => <Tag color="orange">{getMonHocName(id)}</Tag>,
    },
    {
      title: 'Mức độ',
      dataIndex: 'mucDo',
      key: 'mucDo',
      width: 110,
      render: (val: DifficultyLevel) => <Tag color={DIFFICULTY_COLORS[val]}>{val}</Tag>,
    },
    {
      title: 'Khối kiến thức',
      dataIndex: 'khoiKienThucId',
      key: 'khoiKienThucId',
      width: 130,
      render: (id: string) => <Tag color="geekblue">{getKhoiName(id)}</Tag>,
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'ngayTao',
      key: 'ngayTao',
      width: 110,
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 100,
      render: (_: any, record: CauHoi) => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => openEdit(record)} />
          <Popconfirm
            title="Bạn có chắc muốn xóa câu hỏi này?"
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
            <QuestionCircleOutlined style={{ color: '#722ed1' }} />
            <Title level={4} style={{ margin: 0 }}>Quản lý câu hỏi</Title>
            <Tag color="purple">{state.cauHois.length} câu hỏi</Tag>
          </Space>
        }
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={openAdd}>
            Thêm câu hỏi
          </Button>
        }
      >
        <Row gutter={[12, 12]} style={{ marginBottom: 16 }}>
          <Col span={6}>
            <Input
              placeholder="Tìm kiếm câu hỏi..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              allowClear
            />
          </Col>
          <Col span={6}>
            <Select
              placeholder="Lọc theo môn học"
              style={{ width: '100%' }}
              value={filterMonHoc || undefined}
              onChange={setFilterMonHoc}
              allowClear
            >
              {state.monHocs.map(m => (
                <Option key={m.id} value={m.id}>{m.tenMon}</Option>
              ))}
            </Select>
          </Col>
          <Col span={5}>
            <Select
              placeholder="Lọc theo mức độ"
              style={{ width: '100%' }}
              value={filterMucDo || undefined}
              onChange={setFilterMucDo}
              allowClear
            >
              {DIFFICULTIES.map(d => (
                <Option key={d} value={d}>
                  <Tag color={DIFFICULTY_COLORS[d]}>{d}</Tag>
                </Option>
              ))}
            </Select>
          </Col>
          <Col span={5}>
            <Select
              placeholder="Lọc theo khối KT"
              style={{ width: '100%' }}
              value={filterKhoi || undefined}
              onChange={setFilterKhoi}
              allowClear
            >
              {state.khoiKienThucs.map(k => (
                <Option key={k.id} value={k.id}>{k.ten}</Option>
              ))}
            </Select>
          </Col>
          <Col span={2}>
            <Button
              icon={<FilterOutlined />}
              onClick={() => { setFilterMonHoc(''); setFilterMucDo(''); setFilterKhoi(''); setSearchText(''); }}
            >
              Reset
            </Button>
          </Col>
        </Row>

        <Table
          dataSource={filteredData}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10, showTotal: (total) => `Tổng ${total} câu hỏi` }}
          bordered
          size="middle"
        />
      </Card>

      <Modal
        title={editItem ? 'Chỉnh sửa câu hỏi' : 'Thêm câu hỏi mới'}
        visible={modalVisible}
        onOk={handleOk}
        onCancel={() => setModalVisible(false)}
        okText={editItem ? 'Cập nhật' : 'Thêm'}
        cancelText="Hủy"
        width={680}
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="maCauHoi" label="Mã câu hỏi" rules={[{ required: true, message: 'Vui lòng nhập mã câu hỏi!' }]}>
                <Input placeholder="VD: CH001" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="monHocId" label="Môn học" rules={[{ required: true, message: 'Vui lòng chọn môn học!' }]}>
                <Select placeholder="Chọn môn học">
                  {state.monHocs.map(m => (
                    <Option key={m.id} value={m.id}>{m.tenMon}</Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name="noiDung" label="Nội dung câu hỏi" rules={[{ required: true, message: 'Vui lòng nhập nội dung câu hỏi!' }]}>
            <TextArea rows={4} placeholder="Nhập nội dung câu hỏi tự luận..." />
          </Form.Item>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="mucDo" label="Mức độ khó" rules={[{ required: true, message: 'Vui lòng chọn mức độ!' }]}>
                <Select placeholder="Chọn mức độ">
                  {DIFFICULTIES.map(d => (
                    <Option key={d} value={d}>
                      <Tag color={DIFFICULTY_COLORS[d]}>{d}</Tag>
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="khoiKienThucId" label="Khối kiến thức" rules={[{ required: true, message: 'Vui lòng chọn khối kiến thức!' }]}>
                <Select placeholder="Chọn khối kiến thức">
                  {state.khoiKienThucs.map(k => (
                    <Option key={k.id} value={k.id}>{k.ten}</Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name="dapAn" label="Đáp án / Gợi ý">
            <TextArea rows={3} placeholder="Nhập đáp án hoặc gợi ý trả lời (tùy chọn)..." />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        title={`Chi tiết câu hỏi - ${viewItem?.maCauHoi}`}
        visible={viewModalVisible}
        onCancel={() => setViewModalVisible(false)}
        footer={[
          <Button key="close" onClick={() => setViewModalVisible(false)}>Đóng</Button>,
          <Button key="edit" type="primary" icon={<EditOutlined />} onClick={() => { setViewModalVisible(false); if (viewItem) openEdit(viewItem); }}>
            Chỉnh sửa
          </Button>,
        ]}
        width={680}
      >
        {viewItem && (
          <div style={{ lineHeight: '2' }}>
            <p><strong>Môn học:</strong> <Tag color="orange">{getMonHocName(viewItem.monHocId)}</Tag></p>
            <p><strong>Mức độ:</strong> <Tag color={DIFFICULTY_COLORS[viewItem.mucDo]}>{viewItem.mucDo}</Tag></p>
            <p><strong>Khối kiến thức:</strong> <Tag color="geekblue">{getKhoiName(viewItem.khoiKienThucId)}</Tag></p>
            <p><strong>Ngày tạo:</strong> {viewItem.ngayTao}</p>
            <div style={{ background: '#f5f5f5', padding: 12, borderRadius: 6, marginTop: 8 }}>
              <strong>Nội dung câu hỏi:</strong>
              <p style={{ marginTop: 8 }}>{viewItem.noiDung}</p>
            </div>
            {viewItem.dapAn && (
              <div style={{ background: '#f6ffed', padding: 12, borderRadius: 6, marginTop: 8, border: '1px solid #b7eb8f' }}>
                <strong>Đáp án / Gợi ý:</strong>
                <p style={{ marginTop: 8 }}>{viewItem.dapAn}</p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CauHoiManager;