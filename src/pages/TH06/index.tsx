import React, { useState } from 'react';
import { Tabs, Typography, Layout, message, Modal, Select } from 'antd';
import { CompassOutlined, CalendarOutlined, PieChartOutlined, SettingOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-layout';
import moment from 'moment';

import ExploreTab from './components/ExploreTab';
import ScheduleTab from './components/ScheduleTab';
import BudgetTab from './components/BudgetTab';
import AdminTab from './components/AdminTab';
import { initialDestinations, initialItinerary, IDestination, IItinerary } from './data/mockData';

const { Content } = Layout;

const TravelApp: React.FC = () => {
  const [destinations, setDestinations] = useState<IDestination[]>(initialDestinations);
  const [itinerary, setItinerary] = useState<IItinerary>(initialItinerary);

  const [isAddDestModalVisible, setIsAddDestModalVisible] = useState(false);
  const [selectedDestToAdd, setSelectedDestToAdd] = useState<IDestination | null>(null);
  const [selectedDateForDest, setSelectedDateForDest] = useState<string>('');

  const handleAddToSchedule = (destination: IDestination) => {
    if (itinerary.days.length === 0) {
      message.warning('Vui lòng tạo ngày mới trong tab "Lịch trình" trước!');
      return;
    }
    setSelectedDestToAdd(destination);
    setSelectedDateForDest(itinerary.days[0].date);
    setIsAddDestModalVisible(true);
  };

  const confirmAddToSchedule = () => {
    if (!selectedDestToAdd || !selectedDateForDest) return;

    const newDays = [...itinerary.days];
    const dayIndex = newDays.findIndex(d => d.date === selectedDateForDest);

    if (dayIndex !== -1) {
      newDays[dayIndex].destinations.push(selectedDestToAdd.id);
      setItinerary({ ...itinerary, days: newDays });
      message.success(`Đã thêm ${selectedDestToAdd.name} vào ngày ${moment(selectedDateForDest).format('DD/MM/YYYY')}`);
    }

    setIsAddDestModalVisible(false);
    setSelectedDestToAdd(null);
  };

  return (
    <PageContainer title="Ứng dụng chia sẻ & Lên kế hoạch du lịch">
      <Content style={{ backgroundColor: '#fff', padding: 24, borderRadius: 8, overflowX: 'hidden', minHeight: 'calc(100vh - 120px)' }}>
        <Tabs defaultActiveKey="1" size="large">
          <Tabs.TabPane
            tab={<span><CompassOutlined /> Khám phá điểm đến</span>}
            key="1"
          >
            <ExploreTab destinations={destinations} onAddToSchedule={handleAddToSchedule} />
          </Tabs.TabPane>
          <Tabs.TabPane
            tab={<span><CalendarOutlined /> Lịch trình</span>}
            key="2"
          >
            <ScheduleTab itinerary={itinerary} setItinerary={setItinerary} destinations={destinations} />
          </Tabs.TabPane>
          <Tabs.TabPane
            tab={<span><PieChartOutlined /> Ngân sách</span>}
            key="3"
          >
            <BudgetTab itinerary={itinerary} destinations={destinations} />
          </Tabs.TabPane>
          <Tabs.TabPane
            tab={<span><SettingOutlined /> Quản trị</span>}
            key="4"
          >
            <AdminTab destinations={destinations} setDestinations={setDestinations} />
          </Tabs.TabPane>
        </Tabs>
      </Content>

      <Modal
        title="Thêm điểm đến vào lịch trình"
        visible={isAddDestModalVisible}
        onOk={confirmAddToSchedule}
        onCancel={() => {
          setIsAddDestModalVisible(false);
          setSelectedDestToAdd(null);
        }}
        okText="Thêm"
        cancelText="Hủy"
      >
        <div style={{ padding: '20px 0' }}>
          <p>Chọn ngày để thêm <strong>{selectedDestToAdd?.name}</strong> vào lịch trình:</p>
          <Select
            style={{ width: '100%' }}
            value={selectedDateForDest}
            onChange={(val) => setSelectedDateForDest(val)}
          >
            {itinerary.days.map((day) => (
              <Select.Option key={day.date} value={day.date}>
                Ngày {moment(day.date).format('DD/MM/YYYY')}
              </Select.Option>
            ))}
          </Select>
        </div>
      </Modal>
    </PageContainer>
  );
};

export default TravelApp;
