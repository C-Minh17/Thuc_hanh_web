import React, { useState } from 'react';
import { Card, Tabs } from 'antd';
import { PageContainer } from '@ant-design/pro-layout';
import DanhSachCLB from './components/DanhSachCLB';
import QuanLyDangKy from './components/QuanLyDangKy';
import BaoCaoThongKe from './components/BaoCaoThongKe';
import { ClubProvider } from './ClubContext';
import ThanhVienCLB from './components/ThanhVienCLB';

const { TabPane } = Tabs;

const TH05 = () => {
  const [activeTab, setActiveTab] = useState('1');

  return (
    <ClubProvider>
      <PageContainer title="Quản lý hệ thống Câu lạc bộ và Thành viên (TH05)">
        <Card bordered={false}>
          <Tabs activeKey={activeTab} onChange={key => setActiveTab(key)} size="large">
            <TabPane tab="Danh sách câu lạc bộ" key="1">
              <DanhSachCLB onSwitchTab={setActiveTab} />
            </TabPane>
            <TabPane tab="Quản lý đơn đăng ký" key="2">
              <QuanLyDangKy />
            </TabPane>
            <TabPane tab="Thành viên Câu lạc bộ" key="3">
              <ThanhVienCLB />
            </TabPane>
            <TabPane tab="Báo cáo và thống kê" key="4">
              <BaoCaoThongKe />
            </TabPane>
          </Tabs>
        </Card>
      </PageContainer>
    </ClubProvider>
  );
};

export default TH05;
