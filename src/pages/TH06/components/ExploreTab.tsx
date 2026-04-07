import React, { useState } from 'react';
import { Card, Row, Col, Typography, Input, Select, Rate, Tag, Space, Button } from 'antd';
import { EnvironmentOutlined, ClockCircleOutlined, DollarCircleOutlined } from '@ant-design/icons';
import { IDestination } from '../data/mockData';

const { Title, Paragraph, Text } = Typography;
const { Option } = Select;
const { Search } = Input;

interface IExploreTabProps {
  destinations: IDestination[];
  onAddToSchedule?: (destination: IDestination) => void;
}

const ExploreTab: React.FC<IExploreTabProps> = ({ destinations, onAddToSchedule }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterPrice, setFilterPrice] = useState<string>('all');

  const filteredDestinations = destinations.filter(dest => {
    const matchSearch = dest.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchType = filterType === 'all' || dest.type === filterType;
    const matchPrice = filterPrice === 'all' || dest.priceLevel === filterPrice;
    return matchSearch && matchType && matchPrice;
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'beach': return 'blue';
      case 'mountain': return 'green';
      case 'city': return 'purple';
      default: return 'default';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'beach': return 'Bãi biển';
      case 'mountain': return 'Núi';
      case 'city': return 'Thành phố';
      default: return type;
    }
  };

  return (
    <div style={{ padding: '24px 0' }}>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} md={8}>
          <Search 
            placeholder="Tìm kiếm điểm đến..." 
            allowClear 
            size="large"
            onChange={(e) => setSearchTerm(e.target.value)} 
          />
        </Col>
        <Col xs={12} md={8}>
          <Select 
            defaultValue="all" 
            size="large" 
            style={{ width: '100%' }} 
            onChange={(val) => setFilterType(val)}
          >
            <Option value="all">Tất cả loại hình</Option>
            <Option value="beach">Bãi biển</Option>
            <Option value="mountain">Núi</Option>
            <Option value="city">Thành phố</Option>
          </Select>
        </Col>
        <Col xs={12} md={8}>
          <Select 
            defaultValue="all" 
            size="large" 
            style={{ width: '100%' }} 
            onChange={(val) => setFilterPrice(val)}
          >
            <Option value="all">Mọi mức giá</Option>
            <Option value="$">$ (Bình dân)</Option>
            <Option value="$$">$$ (Tiêu chuẩn)</Option>
            <Option value="$$$">$$$ (Cao cấp)</Option>
          </Select>
        </Col>
      </Row>

      <Row gutter={[24, 24]}>
        {filteredDestinations.map(dest => (
          <Col xs={24} sm={12} lg={8} key={dest.id}>
            <Card
              hoverable
              cover={
                <div style={{ height: 200, overflow: 'hidden' }}>
                  <img 
                    alt={dest.name} 
                    src={dest.image} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                </div>
              }
              actions={[
                <Button type="primary" onClick={() => onAddToSchedule?.(dest)}>Thêm vào lịch trình</Button>
              ]}
              style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
              bodyStyle={{ flexGrow: 1 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <Title level={4} style={{ margin: 0 }}>{dest.name}</Title>
                <Tag color={getTypeColor(dest.type)}>{getTypeLabel(dest.type)}</Tag>
              </div>
              
              <Rate disabled defaultValue={dest.rating} style={{ fontSize: 14, marginBottom: 16 }} />
              <Text strong style={{ marginLeft: 8 }}>{dest.rating}/5</Text>
              
              <Paragraph ellipsis={{ rows: 2 }} style={{ color: '#666', minHeight: 44 }}>
                {dest.description}
              </Paragraph>

              <Space direction="vertical" style={{ width: '100%' }}>
                <Space>
                  <ClockCircleOutlined style={{ color: '#1890ff' }} />
                  <Text type="secondary">Thời gian tham quan: {dest.visitTime}h</Text>
                </Space>
                <Space>
                  <DollarCircleOutlined style={{ color: '#52c41a' }} />
                  <Text type="secondary">Mức giá: {dest.priceLevel}</Text>
                </Space>
                <Space>
                  <EnvironmentOutlined style={{ color: '#eb2f96' }} />
                  <Text type="secondary">
                    Tổng chi phí ước tính: {(dest.cost.food + dest.cost.accommodation + dest.cost.travel).toLocaleString()}đ
                  </Text>
                </Space>
              </Space>
            </Card>
          </Col>
        ))}
        {filteredDestinations.length === 0 && (
          <Col span={24}>
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#999' }}>
              Không tìm thấy điểm đến phù hợp.
            </div>
          </Col>
        )}
      </Row>
    </div>
  );
};

export default ExploreTab;
