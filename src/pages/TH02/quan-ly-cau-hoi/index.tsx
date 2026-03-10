import React, { useState } from 'react';
import { Segmented, Space, Typography } from 'antd';
import {
  BookOutlined,
  ReadOutlined,
  QuestionCircleOutlined,
  FileTextOutlined,
} from '@ant-design/icons';
import { AppProvider, useApp } from './components/Appcontext';
import KhoiKienThucManager from './components/Khoikienthucmanager';
import MonHocManager from './components/Monhocmanager';
import CauHoiManager from './components/Cauhoimanager';
import DeThiManager from './components/Dethimanager';


const MENU_ITEMS = [
  { key: 'khoikienthuc', icon: <BookOutlined />, label: 'Khối kiến thức' },
  { key: 'monhoc', icon: <ReadOutlined />, label: 'Môn học' },
  { key: 'cauhoi', icon: <QuestionCircleOutlined />, label: 'Ngân hàng câu hỏi' },
  { key: 'dethi', icon: <FileTextOutlined />, label: 'Quản lý đề thi' },
];

const PageContent: React.FC = () => {
  const [selectedKey, setSelectedKey] = useState('khoikienthuc');

  const renderContent = () => {
    switch (selectedKey) {
      case 'khoikienthuc': return <KhoiKienThucManager />;
      case 'khoikienthuc': return <KhoiKienThucManager />;
      case 'monhoc': return <MonHocManager />;
      case 'cauhoi': return <CauHoiManager />;
      case 'dethi': return <DeThiManager />;
      default: return null;
    }
  };

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <Segmented
          value={selectedKey}
          onChange={(val) => setSelectedKey(val as string)}
          options={MENU_ITEMS.map(item => ({
            value: item.key,
            label: (
              <Space size={4}>
                {item.icon}
                <span>{item.label}</span>
              </Space>
            ),
          }))}
        />
      </div>
      {renderContent()}
    </div>
  );
};

export default () => (
  <AppProvider>
    <PageContent />
  </AppProvider>
);