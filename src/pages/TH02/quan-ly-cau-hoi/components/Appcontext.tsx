import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AppState, KhoiKienThuc, MonHoc, CauHoi, CauTrucDeThi, DeThi } from './types';
const uuidv4 = () => Math.random().toString(36).slice(2);

const defaultData: AppState = {
  khoiKienThucs: [
    { id: '1', ma: 'TQ', ten: 'Tổng quan', moTa: 'Kiến thức tổng quan cơ bản' },
    { id: '2', ma: 'CD', ten: 'Chuyên sâu', moTa: 'Kiến thức chuyên sâu nâng cao' },
    { id: '3', ma: 'UD', ten: 'Ứng dụng', moTa: 'Kiến thức ứng dụng thực tế' },
  ],
  monHocs: [
    { id: '1', maMon: 'KTLT', tenMon: 'Kỹ thuật lập trình', soTinChi: 3 },
    { id: '2', maMon: 'CSDL', tenMon: 'Cơ sở dữ liệu', soTinChi: 3 },
    { id: '3', maMon: 'HTTT', tenMon: 'Hệ thống thông tin', soTinChi: 2 },
  ],
  cauHois: [
    { id: '1', maCauHoi: 'CH001', monHocId: '1', noiDung: 'Giải thích khái niệm biến và kiểu dữ liệu trong lập trình?', mucDo: 'Dễ', khoiKienThucId: '1', ngayTao: '2024-01-01' },
    { id: '2', maCauHoi: 'CH002', monHocId: '1', noiDung: 'Trình bày về đệ quy và ứng dụng trong lập trình?', mucDo: 'Trung bình', khoiKienThucId: '2', ngayTao: '2024-01-02' },
    { id: '3', maCauHoi: 'CH003', monHocId: '1', noiDung: 'Phân tích độ phức tạp thuật toán O(n log n)?', mucDo: 'Khó', khoiKienThucId: '2', ngayTao: '2024-01-03' },
    { id: '4', maCauHoi: 'CH004', monHocId: '2', noiDung: 'Định nghĩa và nêu ví dụ về khóa chính trong CSDL?', mucDo: 'Dễ', khoiKienThucId: '1', ngayTao: '2024-01-04' },
    { id: '5', maCauHoi: 'CH005', monHocId: '2', noiDung: 'Trình bày các dạng chuẩn hóa CSDL (1NF, 2NF, 3NF)?', mucDo: 'Trung bình', khoiKienThucId: '2', ngayTao: '2024-01-05' },
    { id: '6', maCauHoi: 'CH006', monHocId: '2', noiDung: 'Phân tích hiệu năng các chiến lược đánh chỉ mục trong SQL?', mucDo: 'Rất khó', khoiKienThucId: '2', ngayTao: '2024-01-06' },
    { id: '7', maCauHoi: 'CH007', monHocId: '1', noiDung: 'Lập trình hướng đối tượng là gì? Nêu các tính chất cơ bản?', mucDo: 'Dễ', khoiKienThucId: '1', ngayTao: '2024-01-07' },
    { id: '8', maCauHoi: 'CH008', monHocId: '1', noiDung: 'Thiết kế và cài đặt cấu trúc dữ liệu danh sách liên kết đôi?', mucDo: 'Khó', khoiKienThucId: '3', ngayTao: '2024-01-08' },
    { id: '9', maCauHoi: 'CH009', monHocId: '2', noiDung: 'Viết câu truy vấn SQL phức tạp sử dụng JOIN đa bảng?', mucDo: 'Trung bình', khoiKienThucId: '3', ngayTao: '2024-01-09' },
    { id: '10', maCauHoi: 'CH010', monHocId: '2', noiDung: 'Chứng minh BCNF và so sánh với 3NF trong lý thuyết CSDL?', mucDo: 'Rất khó', khoiKienThucId: '2', ngayTao: '2024-01-10' },
  ],
  cauTrucDeThis: [],
  deThis: [],
};

interface AppContextType {
  state: AppState;
  addKhoiKienThuc: (item: Omit<KhoiKienThuc, 'id'>) => void;
  updateKhoiKienThuc: (id: string, item: Partial<KhoiKienThuc>) => void;
  deleteKhoiKienThuc: (id: string) => void;
  addMonHoc: (item: Omit<MonHoc, 'id'>) => void;
  updateMonHoc: (id: string, item: Partial<MonHoc>) => void;
  deleteMonHoc: (id: string) => void;
  addCauHoi: (item: Omit<CauHoi, 'id'>) => void;
  updateCauHoi: (id: string, item: Partial<CauHoi>) => void;
  deleteCauHoi: (id: string) => void;
  addCauTrucDeThi: (item: Omit<CauTrucDeThi, 'id'>) => void;
  updateCauTrucDeThi: (id: string, item: Partial<CauTrucDeThi>) => void;
  deleteCauTrucDeThi: (id: string) => void;
  addDeThi: (item: Omit<DeThi, 'id'>) => void;
  updateDeThi: (id: string, item: Partial<DeThi>) => void;
  deleteDeThi: (id: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(defaultData);

  const addKhoiKienThuc = (item: Omit<KhoiKienThuc, 'id'>) => {
    setState(prev => ({ ...prev, khoiKienThucs: [...prev.khoiKienThucs, { ...item, id: uuidv4() }] }));
  };
  const updateKhoiKienThuc = (id: string, item: Partial<KhoiKienThuc>) => {
    setState(prev => ({ ...prev, khoiKienThucs: prev.khoiKienThucs.map(k => k.id === id ? { ...k, ...item } : k) }));
  };
  const deleteKhoiKienThuc = (id: string) => {
    setState(prev => ({ ...prev, khoiKienThucs: prev.khoiKienThucs.filter(k => k.id !== id) }));
  };

  const addMonHoc = (item: Omit<MonHoc, 'id'>) => {
    setState(prev => ({ ...prev, monHocs: [...prev.monHocs, { ...item, id: uuidv4() }] }));
  };
  const updateMonHoc = (id: string, item: Partial<MonHoc>) => {
    setState(prev => ({ ...prev, monHocs: prev.monHocs.map(m => m.id === id ? { ...m, ...item } : m) }));
  };
  const deleteMonHoc = (id: string) => {
    setState(prev => ({ ...prev, monHocs: prev.monHocs.filter(m => m.id !== id) }));
  };

  const addCauHoi = (item: Omit<CauHoi, 'id'>) => {
    setState(prev => ({ ...prev, cauHois: [...prev.cauHois, { ...item, id: uuidv4() }] }));
  };
  const updateCauHoi = (id: string, item: Partial<CauHoi>) => {
    setState(prev => ({ ...prev, cauHois: prev.cauHois.map(c => c.id === id ? { ...c, ...item } : c) }));
  };
  const deleteCauHoi = (id: string) => {
    setState(prev => ({ ...prev, cauHois: prev.cauHois.filter(c => c.id !== id) }));
  };

  const addCauTrucDeThi = (item: Omit<CauTrucDeThi, 'id'>) => {
    setState(prev => ({ ...prev, cauTrucDeThis: [...prev.cauTrucDeThis, { ...item, id: uuidv4() }] }));
  };
  const updateCauTrucDeThi = (id: string, item: Partial<CauTrucDeThi>) => {
    setState(prev => ({ ...prev, cauTrucDeThis: prev.cauTrucDeThis.map(c => c.id === id ? { ...c, ...item } : c) }));
  };
  const deleteCauTrucDeThi = (id: string) => {
    setState(prev => ({ ...prev, cauTrucDeThis: prev.cauTrucDeThis.filter(c => c.id !== id) }));
  };

  const addDeThi = (item: Omit<DeThi, 'id'>) => {
    setState(prev => ({ ...prev, deThis: [...prev.deThis, { ...item, id: uuidv4() }] }));
  };
  const updateDeThi = (id: string, item: Partial<DeThi>) => {
    setState(prev => ({ ...prev, deThis: prev.deThis.map(d => d.id === id ? { ...d, ...item } : d) }));
  };
  const deleteDeThi = (id: string) => {
    setState(prev => ({ ...prev, deThis: prev.deThis.filter(d => d.id !== id) }));
  };

  return (
    <AppContext.Provider value={{
      state,
      addKhoiKienThuc, updateKhoiKienThuc, deleteKhoiKienThuc,
      addMonHoc, updateMonHoc, deleteMonHoc,
      addCauHoi, updateCauHoi, deleteCauHoi,
      addCauTrucDeThi, updateCauTrucDeThi, deleteCauTrucDeThi,
      addDeThi, updateDeThi, deleteDeThi,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};