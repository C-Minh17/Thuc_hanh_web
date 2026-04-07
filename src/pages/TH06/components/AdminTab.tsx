import React, { useState } from 'react';
import { Table, Button, Space, Modal, Form, Input, InputNumber, Select, Popconfirm, message, Card, Row, Col, Statistic, Descriptions, Typography, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, AreaChartOutlined, EyeOutlined } from '@ant-design/icons';

const { Text } = Typography;
import { IDestination } from '../data/mockData';

const { Option } = Select;
const { TextArea } = Input;

interface IAdminTabProps {
  destinations: IDestination[];
  setDestinations: React.Dispatch<React.SetStateAction<IDestination[]>>;
}

const AdminTab: React.FC<IAdminTabProps> = ({ destinations, setDestinations }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isDetailVisible, setIsDetailVisible] = useState(false);
  const [detailRecord, setDetailRecord] = useState<IDestination | null>(null);
  const [form] = Form.useForm();

  const handleViewDetail = (record: IDestination) => {
    setDetailRecord(record);
    setIsDetailVisible(true);
  };

  const handleAdd = () => {
    setEditingId(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (record: IDestination) => {
    setEditingId(record.id);
    form.setFieldsValue({
      ...record,
      food: record.cost.food,
      accommodation: record.cost.accommodation,
      travel: record.cost.travel,
    });
    setIsModalVisible(true);
  };

  const handleDelete = (id: string) => {
    setDestinations(destinations.filter(d => d.id !== id));
    message.success('Đã xóa điểm đến');
  };

  const handleModalOk = () => {
    form.validateFields().then(values => {
      const newDestination: IDestination = {
        id: editingId || Date.now().toString(),
        name: values.name,
        description: values.description,
        image: values.image || 'https://placehold.co/800x400/999999/ffffff?text=Destination',
        type: values.type,
        priceLevel: values.priceLevel,
        rating: values.rating,
        visitTime: values.visitTime,
        cost: {
          food: values.food,
          accommodation: values.accommodation,
          travel: values.travel,
        }
      };

      if (editingId) {
        setDestinations(destinations.map(d => d.id === editingId ? newDestination : d));
        message.success('Đã cập nhật điểm đến');
      } else {
        setDestinations([...destinations, newDestination]);
        message.success('Đã thêm điểm đến mới');
      }
      setIsModalVisible(false);
    });
  };

  const columns = [
    {
      title: 'Hình ảnh',
      dataIndex: 'image',
      key: 'image',
      render: (text: string) => <img src={text} alt="preview" style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 4 }} />
    },
    {
      title: 'Tên điểm đến',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Loại hình',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => {
        const labels: Record<string, string> = { beach: 'Bãi biển', mountain: 'Núi', city: 'Thành phố' };
        return labels[type] || type;
      }
    },
    {
      title: 'Đánh giá',
      dataIndex: 'rating',
      key: 'rating',
      render: (rating: number) => `${rating}/5`
    },
    {
      title: 'Thời gian (h)',
      dataIndex: 'visitTime',
      key: 'visitTime',
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: IDestination) => (
        <Space size="middle">
          <Button icon={<EyeOutlined />} onClick={() => handleViewDetail(record)} size="small" />
          <Button type="primary" icon={<EditOutlined />} onClick={() => handleEdit(record)} size="small" />
          <Popconfirm title="Xóa điểm đến này?" onConfirm={() => handleDelete(record.id)}>
            <Button danger icon={<DeleteOutlined />} size="small" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px 0' }}>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic title="Lịch trình được tạo tháng này" value={142} prefix={<AreaChartOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic title="Địa điểm phổ biến nhất" value="Phú Quốc" />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic title="Doanh thu ước tính (triệu VNĐ)" value={845} precision={0} />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic title="Tổng ngân sách lưu trú (triệu VNĐ)" value={320} precision={0} valueStyle={{ color: '#cf1322' }} />
          </Card>
        </Col>
      </Row>

      <Card
        title="Quản lý điểm đến"
        extra={<Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>Thêm mới</Button>}
      >
        <Table
          columns={columns}
          dataSource={destinations}
          rowKey="id"
          scroll={{ x: 800 }}
        />
      </Card>

      <Modal
        title={editingId ? 'Sửa điểm đến' : 'Thêm điểm đến mới'}
        visible={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        width={800}
      >
        <Form form={form} layout="vertical">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="name" label="Tên điểm đến" rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}>
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="type" label="Loại hình" rules={[{ required: true }]}>
                <Select>
                  <Option value="beach">Bãi biển</Option>
                  <Option value="mountain">Núi</Option>
                  <Option value="city">Thành phố</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name="description" label="Mô tả" rules={[{ required: true }]}>
            <TextArea rows={3} />
          </Form.Item>
          <Form.Item name="image" label="URL Hình ảnh (để trống sẽ dùng ảnh mặc định)">
            <Input placeholder="https://..." />
          </Form.Item>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="rating" label="Đánh giá (0-5)" rules={[{ required: true }]}>
                <InputNumber min={0} max={5} step={0.1} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="visitTime" label="TG tham quan (h)" rules={[{ required: true }]}>
                <InputNumber min={1} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="priceLevel" label="Mức giá" rules={[{ required: true }]}>
                <Select>
                  <Option value="$">$</Option>
                  <Option value="$$">$$</Option>
                  <Option value="$$$">$$$</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item name="food" label="Chi phí Ăn uống" rules={[{ required: true }]}>
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="accommodation" label="Chi phí Lưu trú" rules={[{ required: true }]}>
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="travel" label="Chi phí Di chuyển" rules={[{ required: true }]}>
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>

      <Modal
        title="Chi tiết điểm đến"
        visible={isDetailVisible}
        onCancel={() => setIsDetailVisible(false)}
        footer={[
          <Button key="close" onClick={() => setIsDetailVisible(false)}>
            Đóng
          </Button>
        ]}
        width={700}
      >
        {detailRecord && (
          <Row gutter={[24, 24]}>
            <Col span={10}>
              <img src={detailRecord.image} alt={detailRecord.name} style={{ width: '100%', borderRadius: 8, objectFit: 'cover' }} />
            </Col>
            <Col span={14}>
              <Descriptions column={1} title={detailRecord.name} bordered size="small">
                <Descriptions.Item label="Loại hình">
                  <Tag color="geekblue">{detailRecord.type === 'beach' ? 'Bãi biển' : detailRecord.type === 'mountain' ? 'Núi' : 'Thành phố'}</Tag>
                </Descriptions.Item>
                <Descriptions.Item label="Đánh giá">
                  <Text strong>{detailRecord.rating} / 5</Text>
                </Descriptions.Item>
                <Descriptions.Item label="Thời gian">
                  {detailRecord.visitTime} giờ
                </Descriptions.Item>
                <Descriptions.Item label="Mức giá">{detailRecord.priceLevel}</Descriptions.Item>
                <Descriptions.Item label="Mô tả">{detailRecord.description}</Descriptions.Item>
                <Descriptions.Item label="CP Ăn uống">{(detailRecord.cost.food).toLocaleString()} đ</Descriptions.Item>
                <Descriptions.Item label="CP Lưu trú">{(detailRecord.cost.accommodation).toLocaleString()} đ</Descriptions.Item>
                <Descriptions.Item label="CP Di chuyển">{(detailRecord.cost.travel).toLocaleString()} đ</Descriptions.Item>
                <Descriptions.Item label="Tổng chi phí">
                  <Text type="success" strong>
                    {(detailRecord.cost.food + detailRecord.cost.accommodation + detailRecord.cost.travel).toLocaleString()} đ
                  </Text>
                </Descriptions.Item>
              </Descriptions>
            </Col>
          </Row>
        )}
      </Modal>
    </div>
  );
};

export default AdminTab;
