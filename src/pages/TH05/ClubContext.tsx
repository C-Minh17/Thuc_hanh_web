import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Club, Registration, ActionLog } from './models';
import moment from 'moment';

interface ClubContextData {
  clubs: Club[];
  registrations: Registration[];
  actionLogs: ActionLog[];
  setClubs: React.Dispatch<React.SetStateAction<Club[]>>;
  setRegistrations: React.Dispatch<React.SetStateAction<Registration[]>>;
  addActionLog: (action: string, actor: string, details: string) => void;
}

const mockClubs: Club[] = [
  {
    id: 'c1',
    avatar: 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png',
    name: 'CLB Âm Nhạc',
    establishedDate: '2020-01-01T00:00:00.000Z',
    description: '<p>Nơi giao lưu học hỏi về <b>Âm nhạc</b></p>',
    president: 'Nguyễn Văn A',
    isActive: true,
  },
  {
    id: 'c2',
    avatar: 'https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png',
    name: 'CLB Cờ Vua',
    establishedDate: '2021-05-10T00:00:00.000Z',
    description: '<p>Nơi dành cho những <i>kỳ thủ</i></p>',
    president: 'Trần Thị B',
    isActive: true,
  },
];

const mockRegistrations: Registration[] = [
  {
    id: 'r1',
    fullName: 'Lê Văn C',
    email: 'levanc@example.com',
    phone: '0987654321',
    gender: 'Male',
    address: 'Hà Nội',
    forte: 'Hát, Đánh đàn',
    clubId: 'c1',
    reason: 'Đam mê âm nhạc',
    status: 'Pending',
    createdAt: '2023-10-01T10:00:00.000Z',
  },
  {
    id: 'r2',
    fullName: 'Phạm Thị D',
    email: 'phamthid@example.com',
    phone: '0123456789',
    gender: 'Female',
    address: 'Hải Phòng',
    forte: 'Cờ tiêu chuẩn',
    clubId: 'c2',
    reason: 'Muốn trở thành kiện tướng',
    status: 'Approved',
    createdAt: '2023-10-02T10:00:00.000Z',
  },
];

const mockActionLogs: ActionLog[] = [
  {
    id: 'l1',
    action: 'Duyệt đơn tĩnh ban đầu',
    timestamp: '2023-10-03T10:00:00.000Z',
    actor: 'System',
    details: 'Đã Approve cho Phạm Thị D',
  }
];

const ClubContext = createContext<ClubContextData | undefined>(undefined);

export const ClubProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [clubs, setClubs] = useState<Club[]>(mockClubs);
  const [registrations, setRegistrations] = useState<Registration[]>(mockRegistrations);
  const [actionLogs, setActionLogs] = useState<ActionLog[]>(mockActionLogs);

  const addActionLog = (action: string, actor: string, details: string) => {
    setActionLogs((prev) => [
      {
        id: Math.random().toString(36).substr(2, 9),
        action,
        timestamp: moment().toISOString(),
        actor,
        details,
      },
      ...prev,
    ]);
  };

  return (
    <ClubContext.Provider
      value={{ clubs, registrations, actionLogs, setClubs, setRegistrations, addActionLog }}
    >
      {children}
    </ClubContext.Provider>
  );
};

export const useClubContext = () => {
  const context = useContext(ClubContext);
  if (!context) {
    throw new Error('useClubContext must be used within a ClubProvider');
  }
  return context;
};
