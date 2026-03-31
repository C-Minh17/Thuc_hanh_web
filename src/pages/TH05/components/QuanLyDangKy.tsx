import React, { useState } from 'react';
import { Table, Button, Space, Modal, Form, Input, Select, Drawer, Popconfirm, Tag, message } from 'antd';
import { EyeOutlined, CheckOutlined, CloseOutlined, HistoryOutlined, DeleteOutlined } from '@ant-design/icons';
import { useClubContext } from '../ClubContext';
import { Registration, RegistrationStatus } from '../models';
import moment from 'moment';

const { Option } = Select;
const { TextArea } = Input;

const QuanLyDangKy: React.FC = () => {
  const { registrations, setRegistrations, clubs, addActionLog, actionLogs } = useClubContext();
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [isRejectModalVisible, setIsRejectModalVisible] = useState(false);
  const [isHistoryDrawerVisible, setIsHistoryDrawerVisible] = useState(false);
  const [rejectingIds, setRejectingIds] = useState<string[]>([]);
  const [rejectReasonForm] = Form.useForm();

  // Single form modal
  const [isFormModalVisible, setIsFormModalVisible] = useState(false);
  const [editingReg, setEditingReg] = useState<Registration | null>(null);
  const [regForm] = Form.useForm();

  const handleApprove = (ids: string[]) => {
    setRegistrations(prev => prev.map(r => ids.includes(r.id) ? { ...r, status: 'Approved' } : r));
    const items = registrations.filter(r => ids.includes(r.id)).map(r => r.fullName).join(', ');
    addActionLog('Duyệt đơn đăng ký', 'Admin', `Đã duyệt đơn cho: ${items}`);
    message.success(`Đã duyệt ${ids.length} đơn đăng ký`);
    setSelectedRowKeys([]);
  };

  const handleOpenReject = (ids: string[]) => {
    setRejectingIds(ids);
    setIsRejectModalVisible(true);
  };

  const handleConfirmReject = () => {
    rejectReasonForm.validateFields().then(values => {
      setRegistrations(prev => prev.map(r => rejectingIds.includes(r.id) ? { ...r, status: 'Rejected', note: values.note } : r));
      const items = registrations.filter(r => rejectingIds.includes(r.id)).map(r => r.fullName).join(', ');
      addActionLog('Từ chối đơn đăng ký', 'Admin', `Đã từ chối đơn: ${items} với lý do: ${values.note}`);
      message.success(`Đã từ chối ${rejectingIds.length} đơn đăng ký`);
      setIsRejectModalVisible(false);
      rejectReasonForm.resetFields();
      setSelectedRowKeys([]);
    });
  };

  const handleDelete = (id: string, name: string) => {
    setRegistrations(prev => prev.filter(r => r.id !== id));
    addActionLog('Xóa đơn', 'Admin', `Đã xóa đơn đăng ký của ${name}`);
    message.success('Đã xóa đơn!');
  };

  const showEditModal = (reg?: Registration) => {
    if (reg) {
      setEditingReg(reg);
      regForm.setFieldsValue(reg);
    } else {
      setEditingReg(null);
      regForm.resetFields();
    }
    setIsFormModalVisible(true);
  };

  const handleSaveForm = () => {
    regForm.validateFields().then(values => {
      const payload: Registration = {
        ...values,
        id: editingReg ? editingReg.id : Math.random().toString(36).substr(2, 9),
        createdAt: editingReg ? editingReg.createdAt : moment().toISOString(),
        status: editingReg ? editingReg.status : 'Pending',
      };

      if (editingReg) {
        setRegistrations(prev => prev.map(r => r.id === editingReg.id ? payload : r));
        addActionLog('Cập nhật đơn', 'Admin', `Đã cập nhật đơn của ${payload.fullName}`);
      } else {
        setRegistrations(prev => [...prev, payload]);
        addActionLog('Thêm mới đơn', 'Admin', `Đã thêm đơn mới cho ${payload.fullName}`);
      }
      message.success('Thành công!');
      setIsFormModalVisible(false);
    });
  };

  const getStatusTag = (status: RegistrationStatus) => {
    switch (status) {
      case 'Approved': return <Tag color="green">Đã duyệt</Tag>;
      case 'Rejected': return <Tag color="red">Từ chối</Tag>;
      default: return <Tag color="blue">Đang đợi</Tag>;
    }
  };

  const columns = [
    { title: 'Họ tên', dataIndex: 'fullName', key: 'fullName', sorter: (a: Registration, b: Registration) => a.fullName.localeCompare(b.fullName) },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'SĐT', dataIndex: 'phone', key: 'phone' },
    { title: 'Giới tính', dataIndex: 'gender', key: 'gender', render: (val: string) => val === 'Male' ? 'Nam' : val === 'Female' ? 'Nữ' : 'Khác' },
    { title: 'CLB', dataIndex: 'clubId', key: 'clubId', render: (id: string) => clubs.find(c => c.id === id)?.name || id },
    { title: 'Sở trường', dataIndex: 'forte', key: 'forte' },
    { title: 'Lí do', dataIndex: 'reason', key: 'reason' },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (val: RegistrationStatus) => getStatusTag(val),
      filters: [
        { text: 'Pending', value: 'Pending' },
        { text: 'Approved', value: 'Approved' },
        { text: 'Rejected', value: 'Rejected' },
      ],
      onFilter: (value: any, record: Registration) => record.status === value,
    },
    { title: 'Ghi chú', dataIndex: 'note', key: 'note' },
    {
      title: 'Thao tác',
      key: 'actions',
      render: (_: any, record: Registration) => (
        <Space>
          <Button size="small" icon={<EyeOutlined />} onClick={() => showEditModal(record)} />
          {record.status === 'Pending' && (
            <>
              <Button size="small" type="primary" icon={<CheckOutlined />} onClick={() => handleApprove([record.id])} />
              <Button size="small" danger icon={<CloseOutlined />} onClick={() => handleOpenReject([record.id])} />
            </>
          )}
          <Popconfirm title="Xóa đơn đăng ký này?" onConfirm={() => handleDelete(record.id, record.fullName)}>
            <Button size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      )
    }
  ];

  const rowSelection = {
    selectedRowKeys,
    onChange: (keys: React.Key[]) => setSelectedRowKeys(keys),
  };

  const hasSelectedPending = selectedRowKeys.length > 0 && selectedRowKeys.every(key => {
    const r = registrations.find(x => x.id === key);
    return r?.status === 'Pending';
  });

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Space>
          <Button type="primary" onClick={() => showEditModal()}>Thêm Mới Đơn</Button>
          <Button
            type="primary"
            disabled={!hasSelectedPending}
            icon={<CheckOutlined />}
            onClick={() => handleApprove(selectedRowKeys as string[])}
          >
            Duyệt ({selectedRowKeys.length}) đơn
          </Button>
          <Button
            danger
            disabled={!hasSelectedPending}
            icon={<CloseOutlined />}
            onClick={() => handleOpenReject(selectedRowKeys as string[])}
          >
            Từ chối ({selectedRowKeys.length}) đơn
          </Button>
        </Space>
        <Button icon={<HistoryOutlined />} onClick={() => setIsHistoryDrawerVisible(true)}>Lịch sử thao tác</Button>
      </div>

      <Table
        rowSelection={rowSelection}
        columns={columns}
        dataSource={registrations}
        rowKey="id"
        scroll={{ x: 'max-content' }}
      />

      {/* Reject Modal */}
      <Modal
        title="Từ chối đơn đăng ký"
        visible={isRejectModalVisible}
        onOk={handleConfirmReject}
        onCancel={() => { setIsRejectModalVisible(false); rejectReasonForm.resetFields(); }}
      >
        <Form form={rejectReasonForm} layout="vertical">
          <Form.Item name="note" label="Lý do từ chối" rules={[{ required: true, message: 'Vui lòng nhập lý do từ chối!' }]}>
            <TextArea rows={4} placeholder="Nhập lý do chi tiết..." />
          </Form.Item>
        </Form>
      </Modal>

      {/* Add/Edit Modal */}
      <Modal title={editingReg ? "Chi tiết/Sửa đơn" : "Tạo đơn đăng ký"} visible={isFormModalVisible} onOk={handleSaveForm} onCancel={() => setIsFormModalVisible(false)} width={800}>
        <Form form={regForm} layout="vertical">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 16px' }}>
            <Form.Item name="fullName" label="Họ tên" style={{ flex: '1 1 45%' }} rules={[{ required: true }]}><Input /></Form.Item>
            <Form.Item name="email" label="Email" style={{ flex: '1 1 45%' }} rules={[{ required: true, type: 'email' }]}><Input /></Form.Item>
            <Form.Item name="phone" label="SĐT" style={{ flex: '1 1 45%' }} rules={[{ required: true }]}><Input /></Form.Item>
            <Form.Item name="gender" label="Giới tính" style={{ flex: '1 1 45%' }} rules={[{ required: true }]}>
              <Select><Option value="Male">Nam</Option><Option value="Female">Nữ</Option><Option value="Other">Khác</Option></Select>
            </Form.Item>
            <Form.Item name="clubId" label="Câu lạc bộ" style={{ flex: '1 1 45%' }} rules={[{ required: true }]}>
              <Select>
                {clubs.filter(c => c.isActive).map(c => <Option key={c.id} value={c.id}>{c.name}</Option>)}
              </Select>
            </Form.Item>
            <Form.Item name="address" label="Địa chỉ" style={{ flex: '1 1 45%' }}><Input /></Form.Item>
            <Form.Item name="forte" label="Sở trường" style={{ flex: '1 1 100%' }}><Input /></Form.Item>
            <Form.Item name="reason" label="Lý do đăng ký" style={{ flex: '1 1 100%' }}><TextArea rows={3} /></Form.Item>
          </div>
        </Form>
      </Modal>

      <Drawer
        title="Lịch sử thao tác"
        placement="right"
        closable={true}
        onClose={() => setIsHistoryDrawerVisible(false)}
        visible={isHistoryDrawerVisible}
        width={400}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {actionLogs.map(log => (
            <div key={log.id} style={{ border: '1px solid #f0f0f0', padding: 12, borderRadius: 4 }}>
              <div style={{ fontWeight: 'bold' }}>[{moment(log.timestamp).format('DD/MM/YYYY HH:mm:ss')}] {log.actor}</div>
              <div style={{ color: '#1890ff' }}>Hành động: {log.action}</div>
              <div style={{ fontSize: 13, color: '#555' }}>{log.details}</div>
            </div>
          ))}
          {actionLogs.length === 0 && <div>Chưa có thao tác nào.</div>}
        </div>
      </Drawer>
    </div>
  );
};

export default QuanLyDangKy;
