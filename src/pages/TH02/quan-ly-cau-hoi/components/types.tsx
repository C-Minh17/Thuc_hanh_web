export type DifficultyLevel = 'Dễ' | 'Trung bình' | 'Khó' | 'Rất khó';

export interface KhoiKienThuc {
  id: string;
  ma: string;
  ten: string;
  moTa?: string;
}

export interface MonHoc {
  id: string;
  maMon: string;
  tenMon: string;
  soTinChi: number;
  moTa?: string;
}

export interface CauHoi {
  id: string;
  maCauHoi: string;
  monHocId: string;
  noiDung: string;
  mucDo: DifficultyLevel;
  khoiKienThucId: string;
  dapAn?: string;
  diemSo?: number;
  ngayTao: string;
}

export interface CauTrucDe {
  mucDo: DifficultyLevel;
  khoiKienThucId: string;
  soLuong: number;
}

export interface CauTrucDeThi {
  id: string;
  tenCauTruc: string;
  monHocId: string;
  cauTrucs: CauTrucDe[];
  ngayTao: string;
}

export interface DeThi {
  id: string;
  maDe: string;
  tenDe: string;
  monHocId: string;
  cauHoiIds: string[];
  cauTrucDeId?: string;
  ngayTao: string;
  moTa?: string;
  thoiGianLamBai?: number;
}

export interface AppState {
  khoiKienThucs: KhoiKienThuc[];
  monHocs: MonHoc[];
  cauHois: CauHoi[];
  cauTrucDeThis: CauTrucDeThi[];
  deThis: DeThi[];
}