import React, { useState } from 'react';
import {
  Table, Button, Modal, Form, Input, Select, Space, Popconfirm,
  Typography, Card, Tag, message, Row, Col, InputNumber, Divider,
  Alert, List, Descriptions, Badge, Tooltip, Steps, Tabs
} from 'antd';
import {
  PlusOutlined, EditOutlined, DeleteOutlined, FileTextOutlined,
  EyeOutlined, ThunderboltOutlined, SaveOutlined, MinusCircleOutlined,
  CheckCircleOutlined, CloseCircleOutlined
} from '@ant-design/icons';
import { useApp } from './Appcontext';
import { DeThi, CauTrucDeThi, CauHoi, DifficultyLevel, CauTrucDe } from './types';

const { Title, Text } = Typography;
const { Option } = Select;
const { TabPane } = Tabs;

const DIFFICULTY_COLORS: Record<DifficultyLevel, string> = {
  'Dễ': 'green',
  'Trung bình': 'blue',
  'Khó': 'orange',
  'Rất khó': 'red',
};

const DIFFICULTIES: DifficultyLevel[] = ['Dễ', 'Trung bình', 'Khó', 'Rất khó'];

const DeThiManager: React.FC = () => {
  const { state, addDeThi, updateDeThi, deleteDeThi, addCauTrucDeThi, updateCauTrucDeThi, deleteCauTrucDeThi } = useApp();

  const [viewDe, setViewDe] = useState<DeThi | null>(null);
  const [viewModalVisible, setViewModalVisible] = useState(false);

  const [cauTrucModalVisible, setCauTrucModalVisible] = useState(false);
  const [editCauTruc, setEditCauTruc] = useState<CauTrucDeThi | null>(null);
  const [cauTrucForm] = Form.useForm();
  const [cauTrucItems, setCauTrucItems] = useState<CauTrucDe[]>([{ mucDo: 'Dễ', khoiKienThucId: '', soLuong: 1 }]);

  const [createDeModalVisible, setCreateDeModalVisible] = useState(false);
  const [createDeForm] = Form.useForm();
  const [selectedCauTrucId, setSelectedCauTrucId] = useState<string>('');
  const [createDeItems, setCreateDeItems] = useState<CauTrucDe[]>([]);
  const [generatedCauHois, setGeneratedCauHois] = useState<CauHoi[]>([]);
  const [generateError, setGenerateError] = useState<string>('');
  const [step, setStep] = useState(0);
  const [selectedMonHocId, setSelectedMonHocId] = useState<string>('');
  const [deNameForm] = Form.useForm();

  const getMonHocName = (id: string) => state.monHocs.find(m => m.id === id)?.tenMon || id;
  const getKhoiName = (id: string) => state.khoiKienThucs.find(k => k.id === id)?.ten || id;

  const nextMaDe = () => {
    const nums = state.deThis.map(d => parseInt(d.maDe.replace('DE', ''), 10)).filter(n => !isNaN(n));
    const max = nums.length > 0 ? Math.max(...nums) : 0;
    return `DE${String(max + 1).padStart(3, '0')}`;
  };

  const openAddCauTruc = () => {
    setEditCauTruc(null);
    cauTrucForm.resetFields();
    setCauTrucItems([{ mucDo: 'Dễ', khoiKienThucId: '', soLuong: 1 }]);
    setCauTrucModalVisible(true);
  };

  const openEditCauTruc = (item: CauTrucDeThi) => {
    setEditCauTruc(item);
    cauTrucForm.setFieldsValue({ tenCauTruc: item.tenCauTruc, monHocId: item.monHocId });
    setCauTrucItems([...item.cauTrucs]);
    setCauTrucModalVisible(true);
  };

  const handleSaveCauTruc = async () => {
    try {
      const values = await cauTrucForm.validateFields();
      if (cauTrucItems.some(c => !c.khoiKienThucId)) {
        message.error('Vui lòng chọn khối kiến thức cho tất cả các dòng!');
        return;
      }
      const data: Omit<CauTrucDeThi, 'id'> = {
        tenCauTruc: values.tenCauTruc,
        monHocId: values.monHocId,
        cauTrucs: cauTrucItems,
        ngayTao: new Date().toISOString().split('T')[0],
      };
      if (editCauTruc) {
        updateCauTrucDeThi(editCauTruc.id, data);
        message.success('Cập nhật cấu trúc đề thi thành công!');
      } else {
        addCauTrucDeThi(data);
        message.success('Lưu cấu trúc đề thi thành công!');
      }
      setCauTrucModalVisible(false);
    } catch { }
  };

  const addCauTrucItem = () => {
    setCauTrucItems([...cauTrucItems, { mucDo: 'Trung bình', khoiKienThucId: '', soLuong: 1 }]);
  };

  const updateCauTrucItem = (idx: number, field: keyof CauTrucDe, value: any) => {
    const updated = [...cauTrucItems];
    (updated[idx] as any)[field] = value;
    setCauTrucItems(updated);
  };

  const removeCauTrucItem = (idx: number) => {
    setCauTrucItems(cauTrucItems.filter((_, i) => i !== idx));
  };

  const generateExam = (monHocId: string, items: CauTrucDe[]): { success: boolean; cauHois: CauHoi[]; error?: string } => {
    const result: CauHoi[] = [];
    const used = new Set<string>();

    for (const item of items) {
      const pool = state.cauHois.filter(c =>
        c.monHocId === monHocId &&
        c.mucDo === item.mucDo &&
        c.khoiKienThucId === item.khoiKienThucId &&
        !used.has(c.id)
      );
      if (pool.length < item.soLuong) {
        const khoiName = getKhoiName(item.khoiKienThucId);
        return {
          success: false,
          cauHois: [],
          error: `Không đủ câu hỏi cho mức độ "${item.mucDo}" thuộc khối "${khoiName}". Cần ${item.soLuong} câu nhưng chỉ có ${pool.length} câu.`,
        };
      }
      const shuffled = [...pool].sort(() => Math.random() - 0.5);
      shuffled.slice(0, item.soLuong).forEach(c => {
        result.push(c);
        used.add(c.id);
      });
    }
    return { success: true, cauHois: result };
  };

  const openCreateDe = () => {
    setStep(0);
    setSelectedMonHocId('');
    setSelectedCauTrucId('');
    setCreateDeItems([{ mucDo: 'Dễ', khoiKienThucId: '', soLuong: 1 }]);
    setGeneratedCauHois([]);
    setGenerateError('');
    createDeForm.resetFields();
    deNameForm.resetFields();
    deNameForm.setFieldsValue({ maDe: nextMaDe() });
    setCreateDeModalVisible(true);
  };

  const handleLoadCauTruc = (id: string) => {
    setSelectedCauTrucId(id);
    const ct = state.cauTrucDeThis.find(c => c.id === id);
    if (ct) {
      setSelectedMonHocId(ct.monHocId);
      createDeForm.setFieldsValue({ monHocId: ct.monHocId });
      setCreateDeItems([...ct.cauTrucs]);
    }
  };

  const handleGenerate = () => {
    const monHocId = createDeForm.getFieldValue('monHocId') || selectedMonHocId;
    if (!monHocId) { message.error('Vui lòng chọn môn học!'); return; }
    if (createDeItems.some(c => !c.khoiKienThucId)) { message.error('Vui lòng chọn đầy đủ khối kiến thức!'); return; }
    const result = generateExam(monHocId, createDeItems);
    if (!result.success) {
      setGenerateError(result.error || 'Lỗi tạo đề thi');
      setGeneratedCauHois([]);
    } else {
      setGenerateError('');
      setGeneratedCauHois(result.cauHois);
      setStep(1);
    }
  };

  const handleSaveDeThi = async () => {
    try {
      const values = await deNameForm.validateFields();
      const monHocId = createDeForm.getFieldValue('monHocId') || selectedMonHocId;
      addDeThi({
        maDe: values.maDe,
        tenDe: values.tenDe,
        monHocId,
        cauHoiIds: generatedCauHois.map(c => c.id),
        cauTrucDeId: selectedCauTrucId || undefined,
        ngayTao: new Date().toISOString().split('T')[0],
        moTa: values.moTa,
        thoiGianLamBai: values.thoiGianLamBai,
      });
      message.success('Lưu đề thi thành công!');
      setCreateDeModalVisible(false);
    } catch { }
  };

  const openViewDe = (de: DeThi) => {
    setViewDe(de);
    setViewModalVisible(true);
  };

  const deColumns = [
    {
      title: 'Mã đề',
      dataIndex: 'maDe',
      key: 'maDe',
      width: 100,
      render: (text: string) => <Tag color="purple" style={{ fontWeight: 600 }}>{text}</Tag>,
    },
    {
      title: 'Tên đề thi',
      dataIndex: 'tenDe',
      key: 'tenDe',
      render: (text: string, record: DeThi) => (
        <a onClick={() => openViewDe(record)} style={{ color: '#1890ff', fontWeight: 500 }}>{text}</a>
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
      title: 'Số câu',
      key: 'soCau',
      width: 90,
      render: (_: any, record: DeThi) => (
        <Badge count={record.cauHoiIds.length} style={{ backgroundColor: '#52c41a' }} />
      ),
    },
    {
      title: 'TG làm bài',
      dataIndex: 'thoiGianLamBai',
      key: 'thoiGianLamBai',
      width: 110,
      render: (val: number) => val ? `${val} phút` : <span style={{ color: '#ccc' }}>—</span>,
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
      width: 120,
      render: (_: any, record: DeThi) => (
        <Space>
          <Tooltip title="Xem chi tiết"><Button type="link" size="small" icon={<EyeOutlined />} onClick={() => openViewDe(record)} /></Tooltip>
          <Popconfirm title="Xóa đề thi này?" onConfirm={() => { deleteDeThi(record.id); message.success('Đã xóa đề thi!'); }} okText="Xóa" cancelText="Hủy">
            <Button type="link" size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const cauTrucColumns = [
    {
      title: 'Tên cấu trúc',
      dataIndex: 'tenCauTruc',
      key: 'tenCauTruc',
      render: (text: string) => <strong>{text}</strong>,
    },
    {
      title: 'Môn học',
      dataIndex: 'monHocId',
      key: 'monHocId',
      render: (id: string) => <Tag color="orange">{getMonHocName(id)}</Tag>,
    },
    {
      title: 'Tổng câu',
      key: 'tongCau',
      width: 100,
      render: (_: any, record: CauTrucDeThi) => (
        <Tag color="blue">{record.cauTrucs.reduce((s, c) => s + c.soLuong, 0)} câu</Tag>
      ),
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
      width: 120,
      render: (_: any, record: CauTrucDeThi) => (
        <Space>
          <Button type="link" size="small" icon={<EditOutlined />} onClick={() => openEditCauTruc(record)} />
          <Popconfirm title="Xóa cấu trúc này?" onConfirm={() => { deleteCauTrucDeThi(record.id); message.success('Đã xóa cấu trúc!'); }} okText="Xóa" cancelText="Hủy">
            <Button type="link" size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Tabs defaultActiveKey="de">
        <TabPane tab={<span><FileTextOutlined /> Đề thi ({state.deThis.length})</span>} key="de">
          <Card
            title={<Title level={4} style={{ margin: 0 }}>Danh sách đề thi</Title>}
            extra={
              <Button type="primary" icon={<ThunderboltOutlined />} onClick={openCreateDe}>
                Tạo đề thi mới
              </Button>
            }
          >
            <Table dataSource={state.deThis} columns={deColumns} rowKey="id" pagination={{ pageSize: 10 }} bordered size="middle" />
          </Card>
        </TabPane>

        <TabPane tab={<span><SaveOutlined /> Cấu trúc đề ({state.cauTrucDeThis.length})</span>} key="cautruc">
          <Card
            title={<Title level={4} style={{ margin: 0 }}>Quản lý cấu trúc đề thi</Title>}
            extra={
              <Button type="primary" icon={<PlusOutlined />} onClick={openAddCauTruc}>
                Thêm cấu trúc
              </Button>
            }
          >
            <Table dataSource={state.cauTrucDeThis} columns={cauTrucColumns} rowKey="id" pagination={{ pageSize: 10 }} bordered size="middle"
              expandable={{
                expandedRowRender: (record: CauTrucDeThi) => (
                  <div style={{ padding: '8px 16px' }}>
                    <strong>Chi tiết cấu trúc:</strong>
                    <div style={{ marginTop: 8, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {record.cauTrucs.map((c, i) => (
                        <Tag key={i} color={DIFFICULTY_COLORS[c.mucDo]}>
                          {c.soLuong} câu {c.mucDo} - {getKhoiName(c.khoiKienThucId)}
                        </Tag>
                      ))}
                    </div>
                  </div>
                ),
              }}
            />
          </Card>
        </TabPane>
      </Tabs>

      <Modal
        title={editCauTruc ? 'Chỉnh sửa cấu trúc đề thi' : 'Thêm cấu trúc đề thi'}
        visible={cauTrucModalVisible}
        onOk={handleSaveCauTruc}
        onCancel={() => setCauTrucModalVisible(false)}
        okText="Lưu cấu trúc"
        cancelText="Hủy"
        width={720}
      >
        <Form form={cauTrucForm} layout="vertical" style={{ marginTop: 16 }}>
          <Row gutter={16}>
            <Col span={14}>
              <Form.Item name="tenCauTruc" label="Tên cấu trúc" rules={[{ required: true, message: 'Nhập tên cấu trúc!' }]}>
                <Input placeholder="VD: Đề cương giữa kỳ..." />
              </Form.Item>
            </Col>
            <Col span={10}>
              <Form.Item name="monHocId" label="Môn học" rules={[{ required: true, message: 'Chọn môn học!' }]}>
                <Select placeholder="Chọn môn học">
                  {state.monHocs.map(m => <Option key={m.id} value={m.id}>{m.tenMon}</Option>)}
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Divider>Cấu trúc câu hỏi</Divider>
          {cauTrucItems.map((item, idx) => (
            <Row key={idx} gutter={8} style={{ marginBottom: 8, alignItems: 'center' }}>
              <Col span={7}>
                <Select
                  value={item.mucDo}
                  onChange={val => updateCauTrucItem(idx, 'mucDo', val)}
                  style={{ width: '100%' }}
                  placeholder="Mức độ"
                >
                  {DIFFICULTIES.map(d => <Option key={d} value={d}><Tag color={DIFFICULTY_COLORS[d]}>{d}</Tag></Option>)}
                </Select>
              </Col>
              <Col span={10}>
                <Select
                  value={item.khoiKienThucId || undefined}
                  onChange={val => updateCauTrucItem(idx, 'khoiKienThucId', val)}
                  style={{ width: '100%' }}
                  placeholder="Khối kiến thức"
                >
                  {state.khoiKienThucs.map(k => <Option key={k.id} value={k.id}>{k.ten}</Option>)}
                </Select>
              </Col>
              <Col span={5}>
                <InputNumber
                  min={1}
                  value={item.soLuong}
                  onChange={val => updateCauTrucItem(idx, 'soLuong', val)}
                  style={{ width: '100%' }}
                  addonAfter="câu"
                />
              </Col>
              <Col span={2}>
                <Button type="link" danger icon={<MinusCircleOutlined />} onClick={() => removeCauTrucItem(idx)} disabled={cauTrucItems.length === 1} />
              </Col>
            </Row>
          ))}
          <Button type="dashed" onClick={addCauTrucItem} icon={<PlusOutlined />} block style={{ marginTop: 8 }}>
            Thêm dòng
          </Button>
          <div style={{ marginTop: 12, textAlign: 'right' }}>
            <Tag color="blue">Tổng: {cauTrucItems.reduce((s, c) => s + (c.soLuong || 0), 0)} câu</Tag>
          </div>
        </Form>
      </Modal>

      <Modal
        title="Tạo đề thi mới"
        visible={createDeModalVisible}
        onCancel={() => setCreateDeModalVisible(false)}
        footer={null}
        width={800}
      >
        <Steps current={step} style={{ marginBottom: 24 }}>
          <Steps.Step title="Cấu hình đề" icon={<FileTextOutlined />} />
          <Steps.Step title="Xem & lưu đề" icon={<SaveOutlined />} />
        </Steps>

        {step === 0 && (
          <div>
            <Form form={createDeForm} layout="vertical">
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="monHocId" label="Môn học" rules={[{ required: true, message: 'Chọn môn học!' }]}>
                    <Select
                      placeholder="Chọn môn học"
                      onChange={val => { setSelectedMonHocId(val); setSelectedCauTrucId(''); }}
                    >
                      {state.monHocs.map(m => <Option key={m.id} value={m.id}>{m.tenMon}</Option>)}
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Tải cấu trúc có sẵn (tùy chọn)">
                    <Select
                      placeholder="Chọn cấu trúc đề..."
                      value={selectedCauTrucId || undefined}
                      onChange={handleLoadCauTruc}
                      allowClear
                    >
                      {state.cauTrucDeThis
                        .filter(c => !createDeForm.getFieldValue('monHocId') || c.monHocId === createDeForm.getFieldValue('monHocId'))
                        .map(c => <Option key={c.id} value={c.id}>{c.tenCauTruc} ({getMonHocName(c.monHocId)})</Option>)}
                    </Select>
                  </Form.Item>
                </Col>
              </Row>
            </Form>

            <Divider>Cấu trúc câu hỏi</Divider>
            {createDeItems.map((item, idx) => (
              <Row key={idx} gutter={8} style={{ marginBottom: 8, alignItems: 'center' }}>
                <Col span={7}>
                  <Select
                    value={item.mucDo}
                    onChange={val => {
                      const updated = [...createDeItems];
                      updated[idx].mucDo = val;
                      setCreateDeItems(updated);
                    }}
                    style={{ width: '100%' }}
                  >
                    {DIFFICULTIES.map(d => <Option key={d} value={d}><Tag color={DIFFICULTY_COLORS[d]}>{d}</Tag></Option>)}
                  </Select>
                </Col>
                <Col span={10}>
                  <Select
                    value={item.khoiKienThucId || undefined}
                    onChange={val => {
                      const updated = [...createDeItems];
                      updated[idx].khoiKienThucId = val;
                      setCreateDeItems(updated);
                    }}
                    style={{ width: '100%' }}
                    placeholder="Khối kiến thức"
                  >
                    {state.khoiKienThucs.map(k => <Option key={k.id} value={k.id}>{k.ten}</Option>)}
                  </Select>
                </Col>
                <Col span={5}>
                  <InputNumber
                    min={1}
                    value={item.soLuong}
                    onChange={val => {
                      const updated = [...createDeItems];
                      updated[idx].soLuong = val || 1;
                      setCreateDeItems(updated);
                    }}
                    style={{ width: '100%' }}
                    addonAfter="câu"
                  />
                </Col>
                <Col span={2}>
                  <Button type="link" danger icon={<MinusCircleOutlined />} onClick={() => setCreateDeItems(createDeItems.filter((_, i) => i !== idx))} disabled={createDeItems.length === 1} />
                </Col>
              </Row>
            ))}
            <Button type="dashed" onClick={() => setCreateDeItems([...createDeItems, { mucDo: 'Trung bình', khoiKienThucId: '', soLuong: 1 }])} icon={<PlusOutlined />} block style={{ marginBottom: 12 }}>
              Thêm dòng
            </Button>

            {generateError && (
              <Alert type="error" message={generateError} icon={<CloseCircleOutlined />} showIcon style={{ marginBottom: 12 }} />
            )}

            <Button type="primary" icon={<ThunderboltOutlined />} onClick={handleGenerate} block size="large">
              Tạo đề thi tự động
            </Button>
          </div>
        )}

        {step === 1 && generatedCauHois.length > 0 && (
          <div>
            <Alert
              type="success"
              message={`Đã tạo đề thi với ${generatedCauHois.length} câu hỏi thành công!`}
              icon={<CheckCircleOutlined />}
              showIcon
              style={{ marginBottom: 16 }}
            />

            <List
              size="small"
              bordered
              dataSource={generatedCauHois}
              style={{ maxHeight: 280, overflowY: 'auto', marginBottom: 16 }}
              renderItem={(item, index) => (
                <List.Item>
                  <div style={{ width: '100%' }}>
                    <Row justify="space-between" align="middle">
                      <Col>
                        <Text strong>Câu {index + 1}.</Text>
                        <Tag color="purple" style={{ marginLeft: 8 }}>{item.maCauHoi}</Tag>
                        <Tag color={DIFFICULTY_COLORS[item.mucDo]}>{item.mucDo}</Tag>
                        <Tag color="geekblue">{getKhoiName(item.khoiKienThucId)}</Tag>
                      </Col>
                    </Row>
                    <div style={{ marginTop: 4, color: '#555', fontSize: 13 }}>
                      {item.noiDung.length > 100 ? item.noiDung.substring(0, 100) + '...' : item.noiDung}
                    </div>
                  </div>
                </List.Item>
              )}
            />

            <Divider>Thông tin đề thi</Divider>
            <Form form={deNameForm} layout="vertical">
              <Row gutter={16}>
                <Col span={8}>
                  <Form.Item name="maDe" label="Mã đề" rules={[{ required: true }]}>
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={16}>
                  <Form.Item name="tenDe" label="Tên đề thi" rules={[{ required: true, message: 'Nhập tên đề thi!' }]}>
                    <Input placeholder="VD: Đề thi giữa kỳ - Kỳ 1 2024..." />
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={16}>
                <Col span={8}>
                  <Form.Item name="thoiGianLamBai" label="Thời gian làm bài (phút)">
                    <InputNumber min={15} max={300} style={{ width: '100%' }} placeholder="90" />
                  </Form.Item>
                </Col>
                <Col span={16}>
                  <Form.Item name="moTa" label="Mô tả / Ghi chú">
                    <Input placeholder="Mô tả thêm về đề thi..." />
                  </Form.Item>
                </Col>
              </Row>
            </Form>

            <Row gutter={8}>
              <Col span={12}>
                <Button block onClick={() => setStep(0)}>← Quay lại</Button>
              </Col>
              <Col span={12}>
                <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveDeThi} block>
                  Lưu đề thi
                </Button>
              </Col>
            </Row>
          </div>
        )}
      </Modal>

      <Modal
        title={`Chi tiết đề thi - ${viewDe?.maDe}`}
        visible={viewModalVisible}
        onCancel={() => setViewModalVisible(false)}
        footer={[<Button key="close" onClick={() => setViewModalVisible(false)}>Đóng</Button>]}
        width={760}
      >
        {viewDe && (
          <div>
            <Descriptions bordered size="small" column={2} style={{ marginBottom: 16 }}>
              <Descriptions.Item label="Mã đề">{viewDe.maDe}</Descriptions.Item>
              <Descriptions.Item label="Tên đề thi">{viewDe.tenDe}</Descriptions.Item>
              <Descriptions.Item label="Môn học">{getMonHocName(viewDe.monHocId)}</Descriptions.Item>
              <Descriptions.Item label="Số câu hỏi">{viewDe.cauHoiIds.length} câu</Descriptions.Item>
              <Descriptions.Item label="Thời gian">{viewDe.thoiGianLamBai ? `${viewDe.thoiGianLamBai} phút` : '—'}</Descriptions.Item>
              <Descriptions.Item label="Ngày tạo">{viewDe.ngayTao}</Descriptions.Item>
              {viewDe.moTa && <Descriptions.Item label="Mô tả" span={2}>{viewDe.moTa}</Descriptions.Item>}
            </Descriptions>
            <Divider>Danh sách câu hỏi</Divider>
            <List
              size="small"
              bordered
              dataSource={viewDe.cauHoiIds.map(id => state.cauHois.find(c => c.id === id)).filter(Boolean) as CauHoi[]}
              style={{ maxHeight: 340, overflowY: 'auto' }}
              renderItem={(item, index) => (
                <List.Item>
                  <div style={{ width: '100%' }}>
                    <Row>
                      <Col flex="auto">
                        <Text strong>Câu {index + 1}.</Text>
                        <Tag color="purple" style={{ marginLeft: 8 }}>{item.maCauHoi}</Tag>
                        <Tag color={DIFFICULTY_COLORS[item.mucDo]}>{item.mucDo}</Tag>
                        <Tag color="geekblue">{getKhoiName(item.khoiKienThucId)}</Tag>
                      </Col>
                    </Row>
                    <div style={{ marginTop: 6, color: '#333' }}>{item.noiDung}</div>
                  </div>
                </List.Item>
              )}
            />
          </div>
        )}
      </Modal>
    </div>
  );
};

export default DeThiManager;