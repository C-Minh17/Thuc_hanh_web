import React, { useState } from 'react';
import { Table, Button, Space, Modal, Form, Select, message, Tag } from 'antd';
import { SwapOutlined } from '@ant-design/icons';
import { useClubContext } from '../ClubContext';

const { Option } = Select;

const ThanhVienCLB: React.FC = () => {
  const { registrations, setRegistrations, clubs, addActionLog } = useClubContext();
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [isChangeClubVisible, setIsChangeClubVisible] = useState(false);
  const [clubForm] = Form.useForm();
  const [filterClubId, setFilterClubId] = useState<string | undefined>(undefined);

  // Only approved members
  const approvedMembers = registrations.filter(r => r.status === 'Approved');
  const displayedMembers = filterClubId ? approvedMembers.filter(r => r.clubId === filterClubId) : approvedMembers;

  const handleOpenChangeClub = () => {
    if (selectedRowKeys.length === 0) {
      message.warning('Vui lòng chọn ít nhất 1 thành viên để chuyển CLB');
      return;
    }
    setIsChangeClubVisible(true);
  };

  const handleConfirmChangeClub = () => {
    clubForm.validateFields().then(values => {
      const destinationClubId = values.newClubId;
      const destinationClub = clubs.find(c => c.id === destinationClubId);

      setRegistrations(prev => prev.map(r => 
        selectedRowKeys.includes(r.id) ? { ...r, clubId: destinationClubId } : r
      ));

      const memberNames = registrations.filter(r => selectedRowKeys.includes(r.id)).map(r => r.fullName).join(', ');
      addActionLog('Chuyển CLB', 'Admin', `Đã chuyển [${memberNames}] sang CLB ${destinationClub?.name}`);
      message.success(`Đã chuyển ${selectedRowKeys.length} thành viên sang ${destinationClub?.name}`);
      
      setIsChangeClubVisible(false);
      clubForm.resetFields();
      setSelectedRowKeys([]);
    });
  };

  const columns = [
    { title: 'Họ tên', dataIndex: 'fullName', key: 'fullName' },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'SĐT', dataIndex: 'phone', key: 'phone' },
    { title: 'Giới tính', dataIndex: 'gender', key: 'gender', render: (val: string) => val === 'Male' ? 'Nam' : val === 'Female' ? 'Nữ' : 'Khác' },
    { 
      title: 'CLB hiện tại', 
      dataIndex: 'clubId', 
      key: 'clubId', 
      render: (id: string) => {
        const c = clubs.find(c => c.id === id);
        return <Tag color="geekblue">{c?.name || id}</Tag>;
      } 
    },
    { title: 'Vai trò', key: 'role', render: () => 'Thành viên' },
  ];

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
        <Space>
          <span style={{ fontWeight: 'bold' }}>Lọc theo CLB:</span>
          <Select 
            style={{ width: 250 }} 
            placeholder="Tất cả CLB" 
            allowClear 
            onChange={val => setFilterClubId(val)}
          >
            {clubs.map(c => <Option key={c.id} value={c.id}>{c.name}</Option>)}
          </Select>
        </Space>

        <Button 
          type="primary" 
          disabled={selectedRowKeys.length === 0} 
          icon={<SwapOutlined />} 
          onClick={handleOpenChangeClub}
        >
          Chuyển CLB cho ({selectedRowKeys.length}) thành viên
        </Button>
      </div>

      <Table 
        rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }} 
        columns={columns} 
        dataSource={displayedMembers} 
        rowKey="id" 
      />

      <Modal 
        title={`Chuyển CLB cho ${selectedRowKeys.length} thành viên`} 
        visible={isChangeClubVisible} 
        onOk={handleConfirmChangeClub} 
        onCancel={() => { setIsChangeClubVisible(false); clubForm.resetFields(); }}
      >
        <Form form={clubForm} layout="vertical">
          <p>Bạn đang thao tác điều chuyển nơi sinh hoạt cho <b>{selectedRowKeys.length}</b> thành viên.</p>
          <Form.Item name="newClubId" label="Câu lạc bộ chuyển đến" rules={[{ required: true, message: 'Vui lòng chọn CLB đích!' }]}>
            <Select placeholder="Chọn câu lạc bộ...">
              {clubs.filter(c => c.isActive).map(c => <Option key={c.id} value={c.id}>{c.name}</Option>)}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ThanhVienCLB;
