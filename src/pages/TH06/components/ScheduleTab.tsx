import React, { useState } from 'react';
import { Card, Button, List, Typography, Space, Popconfirm, Divider, Row, Col, Tag, Statistic, DatePicker, Modal } from 'antd';
import { PlusOutlined, DeleteOutlined, CompassOutlined } from '@ant-design/icons';
import moment from 'moment';
import { IItinerary, IDestination } from '../data/mockData';

const { Title, Text } = Typography;

interface IScheduleTabProps {
  itinerary: IItinerary;
  setItinerary: React.Dispatch<React.SetStateAction<IItinerary>>;
  destinations: IDestination[];
}

const ScheduleTab: React.FC<IScheduleTabProps> = ({ itinerary, setItinerary, destinations }) => {
  const [isAddDayModalVisible, setIsAddDayModalVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState<moment.Moment | null>(null);

  const getDestinationById = (id: string) => destinations.find(d => d.id === id);

  const handleConfirmAddDay = () => {
    if (selectedDate) {
      const dateString = selectedDate.format('YYYY-MM-DD');
      if (itinerary.days.find(d => d.date === dateString)) {
        Modal.error({ title: 'Lỗi', content: 'Ngày này đã có trong lịch trình!' });
        return;
      }
      const newDays = [...itinerary.days, { date: dateString, destinations: [] }].sort((a, b) => a.date.localeCompare(b.date));
      setItinerary({
        ...itinerary,
        days: newDays
      });
      setIsAddDayModalVisible(false);
      setSelectedDate(null);
    }
  };

  const handleRemoveDay = (dayIndex: number) => {
    const newDays = [...itinerary.days];
    newDays.splice(dayIndex, 1);
    setItinerary({ ...itinerary, days: newDays });
  };

  const handleRemoveDestination = (dayIndex: number, destIdToRemove: string) => {
    const newDays = [...itinerary.days];
    newDays[dayIndex].destinations = newDays[dayIndex].destinations.filter(id => id !== destIdToRemove);
    setItinerary({ ...itinerary, days: newDays });
  };

  // Calculate totals
  let totalCalculatedCost = 0;
  let totalTravelTime = 0;

  itinerary.days.forEach(day => {
    day.destinations.forEach(destId => {
      const dest = getDestinationById(destId);
      if (dest) {
        totalCalculatedCost += (dest.cost.food + dest.cost.accommodation + dest.cost.travel);
        totalTravelTime += dest.visitTime;
      }
    });
  });

  return (
    <div style={{ padding: '24px 0' }}>
      <Row gutter={[24, 24]}>
        <Col xs={24} sm={24} md={24} lg={16}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
            <Title level={3} style={{ margin: 0 }}>Lịch trình: {itinerary.title}</Title>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsAddDayModalVisible(true)}>
              Thêm ngày mới
            </Button>
          </div>

          {itinerary.days.map((day, dayIndex) => (
            <Card
              key={day.date}
              title={`Ngày ${moment(day.date).format('DD/MM/YYYY')}`}
              extra={
                <Popconfirm
                  title="Bạn có chắc chắn muốn xóa ngày này?"
                  onConfirm={() => handleRemoveDay(dayIndex)}
                  okText="Có"
                  cancelText="Không"
                >
                  <Button danger icon={<DeleteOutlined />} type="text" />
                </Popconfirm>
              }
              style={{ marginBottom: 24 }}
            >
              {day.destinations.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '20px 0', color: '#aaa' }}>
                  Chưa có điểm đến nào. Hãy chọn từ tab "Khám phá".
                </div>
              ) : (
                <List
                  itemLayout="horizontal"
                  dataSource={day.destinations}
                  renderItem={(destId) => {
                    const dest = getDestinationById(destId);
                    if (!dest) return null;
                    return (
                      <List.Item
                        actions={[
                          <Button
                            danger
                            type="text"
                            icon={<DeleteOutlined />}
                            onClick={() => handleRemoveDestination(dayIndex, destId)}
                            title="Xóa điểm đến"
                          />
                        ]}
                      >
                        <List.Item.Meta
                          avatar={<img src={dest.image} alt={dest.name} style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8, flexShrink: 0, minWidth: 80 }} />}
                          title={<Text strong>{dest.name}</Text>}
                          description={
                            <Space direction="vertical" size="small" style={{ width: '100%' }}>
                              <Text type="secondary">{dest.description}</Text>
                              <Space wrap style={{ marginTop: 4 }}>
                                <Tag color="blue">Tham quan: {dest.visitTime}h</Tag>
                                <Tag color="green">Chi phí: {(dest.cost.food + dest.cost.accommodation + dest.cost.travel).toLocaleString()}đ</Tag>
                              </Space>
                            </Space>
                          }
                        />
                      </List.Item>
                    );
                  }}
                />
              )}
            </Card>
          ))}
          {itinerary.days.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#999', border: '1px dashed #d9d9d9', borderRadius: 8 }}>
              Lịch trình của bạn đang trống. Hãy thêm ngày để bắt đầu.
            </div>
          )}
        </Col>

        <Col xs={24} sm={24} md={24} lg={8}>
          <Card title="Tổng quan chuyến đi" bordered={false}>
            <Row gutter={[16, 24]}>
              <Col span={12}>
                <Statistic title="Tổng số ngày" value={itinerary.days.length} suffix="ngày" />
              </Col>
              <Col span={12}>
                <Statistic
                  title="Tổng điểm đến"
                  value={itinerary.days.reduce((acc, curr) => acc + curr.destinations.length, 0)}
                  suffix="địa điểm"
                />
              </Col>
              <Divider style={{ margin: '12px 0' }} />
              <Col span={24}>
                <Statistic title="Ngân sách dự kiến" value={itinerary.totalBudget} suffix="VNĐ" valueStyle={{ color: '#1890ff' }} />
              </Col>
              <Col span={24}>
                <Statistic
                  title="Ước tính chi phí"
                  value={totalCalculatedCost}
                  suffix="VNĐ"
                  valueStyle={{ color: totalCalculatedCost > itinerary.totalBudget ? '#f5222d' : '#52c41a' }}
                />
              </Col>
              <Divider style={{ margin: '12px 0' }} />
              <Col span={24}>
                <Space align="center">
                  <CompassOutlined style={{ fontSize: 24, color: '#fa8c16' }} />
                  <div>
                    <Text type="secondary" style={{ display: 'block' }}>Thời gian di chuyển/tham quan</Text>
                    <Text strong style={{ fontSize: 20 }}>{totalTravelTime} <Text type="secondary">giờ</Text></Text>
                  </div>
                </Space>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>

      <Modal
        title="Thêm ngày vào lịch trình"
        visible={isAddDayModalVisible}
        onOk={handleConfirmAddDay}
        onCancel={() => {
          setIsAddDayModalVisible(false);
          setSelectedDate(null);
        }}
        okText="Thêm"
        cancelText="Hủy"
      >
        <div style={{ padding: '20px 0' }}>
          <Space>
            <span>Chọn ngày: </span>
            <DatePicker
              value={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              format="DD/MM/YYYY"
            />
          </Space>
        </div>
      </Modal>
    </div>
  );
};

export default ScheduleTab;
