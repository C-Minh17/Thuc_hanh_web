import React, { useState } from 'react';
import { Table, Button, Space, Modal, Form, Input, DatePicker, Switch, message, Popconfirm, Avatar, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, UsergroupAddOutlined } from '@ant-design/icons';
import { useClubContext } from '../ClubContext';
import { Club } from '../models';
import moment from 'moment';

const { TextArea } = Input;

interface DanhSachCLBProps {
  onSwitchTab?: (key: string) => void;
}

const DanhSachCLB: React.FC<DanhSachCLBProps> = ({ onSwitchTab }) => {
  const { clubs, setClubs, addActionLog } = useClubContext();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingClub, setEditingClub] = useState<Club | null>(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');

  const showModal = (club?: Club) => {
    if (club) {
      setEditingClub(club);
      form.setFieldsValue({
        ...club,
        establishedDate: club.establishedDate ? moment(club.establishedDate) : null,
      });
    } else {
      setEditingClub(null);
      form.resetFields();
    }
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  const handleSave = () => {
    form.validateFields().then((values) => {
      const payload: Club = {
        ...values,
        id: editingClub ? editingClub.id : Math.random().toString(36).substr(2, 9),
        establishedDate: values.establishedDate ? values.establishedDate.toISOString() : moment().toISOString(),
      };

      if (editingClub) {
        setClubs(clubs.map((c) => (c.id === editingClub.id ? payload : c)));
        addActionLog('Cập nhật CLB', 'Admin', `Đã cập nhật CLB ${payload.name}`);
        message.success('Cập nhật câu lạc bộ thành công');
      } else {
        if (!payload.avatar) payload.avatar = 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png';
        setClubs([...clubs, payload]);
        addActionLog('Thêm mới CLB', 'Admin', `Đã thêm CLB ${payload.name}`);
        message.success('Thêm mới câu lạc bộ thành công');
      }
      setIsModalVisible(false);
    });
  };

  const handleDelete = (id: string, name: string) => {
    setClubs(clubs.filter((c) => c.id !== id));
    addActionLog('Xóa CLB', 'Admin', `Đã xóa CLB ${name}`);
    message.success('Đã xóa câu lạc bộ');
  };

  const filteredClubs = clubs.filter(c => 
    c.name.toLowerCase().includes(searchText.toLowerCase()) || 
    c.president.toLowerCase().includes(searchText.toLowerCase())
  );

  const columns = [
    {
      title: 'Ảnh',
      dataIndex: 'avatar',
      key: 'avatar',
      render: (url: string) => <Avatar src={url} shape="square" size="large" />,
    },
    {
      title: 'Tên CLB',
      dataIndex: 'name',
      key: 'name',
      sorter: (a: Club, b: Club) => a.name.localeCompare(b.name),
    },
    {
      title: 'Ngày thành lập',
      dataIndex: 'establishedDate',
      key: 'establishedDate',
      render: (val: string) => val ? moment(val).format('DD/MM/YYYY') : '',
      sorter: (a: Club, b: Club) => moment(a.establishedDate).valueOf() - moment(b.establishedDate).valueOf(),
    },
    {
      title: 'Chủ nhiệm',
      dataIndex: 'president',
      key: 'president',
      sorter: (a: Club, b: Club) => a.president.localeCompare(b.president),
    },
    {
      title: 'Đang hoạt động',
      dataIndex: 'isActive',
      key: 'isActive',
      render: (val: boolean) => <Tag color={val ? 'green' : 'red'}>{val ? 'Có' : 'Không'}</Tag>,
      filters: [
        { text: 'Có', value: true },
        { text: 'Không', value: false },
      ],
      onFilter: (value: boolean | React.Key, record: Club) => record.isActive === value,
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      key: 'description',
      render: (val: string) => (
        <div dangerouslySetInnerHTML={{ __html: val }} style={{ maxWidth: 200, WebkitLineClamp: 2, display: '-webkit-box', WebkitBoxOrient: 'vertical', overflow: 'hidden' }} />
      ),
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: Club) => (
        <Space size="middle">
          <Button type="primary" size="small" icon={<EditOutlined />} onClick={() => showModal(record)}>
            Sửa
          </Button>
          <Popconfirm
            title={`Bạn có chắc chắn muốn xóa CLB ${record.name}?`}
            onConfirm={() => handleDelete(record.id, record.name)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Button type="primary" danger size="small" icon={<DeleteOutlined />}>
              Xóa
            </Button>
          </Popconfirm>
          <Button size="small" icon={<UsergroupAddOutlined />} onClick={() => {
            if (onSwitchTab) onSwitchTab('3');
          }}>
            Xem TV
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
        <Input.Search 
          placeholder="Tìm kiếm CLB theo tên, chủ nhiệm..." 
          onChange={e => setSearchText(e.target.value)} 
          style={{ width: 300 }} 
          allowClear 
        />
        <Button type="primary" icon={<PlusOutlined />} onClick={() => showModal()}>
          Thêm Câu lạc bộ
        </Button>
      </div>

      <Table columns={columns} dataSource={filteredClubs} rowKey="id" pagination={{ pageSize: 10 }} />

      <Modal
        title={editingClub ? 'Chỉnh sửa Câu lạc bộ' : 'Thêm mới Câu lạc bộ'}
        visible={isModalVisible}
        onOk={handleSave}
        onCancel={handleCancel}
        width={600}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Tên Câu lạc bộ" rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}>
            <Input placeholder="Tên câu lạc bộ" />
          </Form.Item>
          
          <Form.Item name="avatar" label="Ảnh đại diện (URL)">
            <Input placeholder="https://..." />
          </Form.Item>

          <Form.Item name="establishedDate" label="Ngày thành lập" rules={[{ required: true, message: 'Vui lòng chọn ngày thành lập!' }]}>
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
          </Form.Item>

          <Form.Item name="president" label="Chủ nhiệm" rules={[{ required: true, message: 'Vui lòng nhập chủ nhiệm!' }]}>
            <Input placeholder="Nguyễn Văn A" />
          </Form.Item>

          <Form.Item name="isActive" label="Trạng thái hoạt động" valuePropName="checked" initialValue={true}>
            <Switch checkedChildren="Có" unCheckedChildren="Không" />
          </Form.Item>

          <Form.Item name="description" label="Mô tả (HTML)" rules={[{ required: true, message: 'Vui lòng nhập mô tả!' }]}>
            <TextArea rows={4} placeholder="<p>Mô tả chi tiết...</p>" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default DanhSachCLB;
