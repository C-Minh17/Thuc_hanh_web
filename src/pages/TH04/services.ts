const generateId = () => Math.random().toString(36).substring(2, 9);

export interface SoVanBang {
  id: string;
  nam: number;
  tenSo: string;
  soHienTai: number;
}

export interface QuyetDinhTotNghiep {
  id: string;
  soQuyetDinh: string;
  ngayBanHanh: string;
  trichYeu: string;
  idSoVanBang: string;
}

export interface CauHinhBieuMau {
  id: string;
  tenTruong: string;
  kieuDuLieu: 'String' | 'Number' | 'Date';
}

export interface ThongTinVanBang {
  id: string;
  soVaoSo: number;
  soHieuVanBang: string;
  maSinhVien: string;
  hoTen: string;
  ngaySinh: string;
  idQuyetDinh: string;
  dynamicFields: Record<string, any>;
}

export interface TraCuuStat {
  idQuyetDinh: string;
  soLuot: number;
}

const KEYS = {
  SO_VAN_BANG: 'TH04_SO_VAN_BANG',
  QUYET_DINH: 'TH04_QUYET_DINH',
  CAU_HINH: 'TH04_CAU_HINH',
  VAN_BANG: 'TH04_VAN_BANG',
  TRA_CUU_STAT: 'TH04_TRA_CUU_STAT',
};

function getLocal<T>(key: string): T[] {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
}

function setLocal<T>(key: string, data: T[]) {
  localStorage.setItem(key, JSON.stringify(data));
}

export const SobaVanBangService = {
  getAll: () => getLocal<SoVanBang>(KEYS.SO_VAN_BANG),
  add: (data: Omit<SoVanBang, 'id' | 'soHienTai'>) => {
    const list = SobaVanBangService.getAll();
    const newItem = { ...data, id: generateId(), soHienTai: 0 };
    setLocal(KEYS.SO_VAN_BANG, [...list, newItem]);
    return newItem;
  },
  update: (id: string, data: Partial<Omit<SoVanBang, 'id' | 'soHienTai'>>) => {
    const list = SobaVanBangService.getAll();
    const idx = list.findIndex(x => x.id === id);
    if (idx > -1) {
      list[idx] = { ...list[idx], ...data };
      setLocal(KEYS.SO_VAN_BANG, list);
    }
  },
  delete: (id: string) => {
    const list = SobaVanBangService.getAll().filter(x => x.id !== id);
    setLocal(KEYS.SO_VAN_BANG, list);
  },
  incrementSoVaoSo: (id: string) => {
    const list = SobaVanBangService.getAll();
    const idx = list.findIndex(x => x.id === id);
    if (idx > -1) {
      list[idx].soHienTai += 1;
      setLocal(KEYS.SO_VAN_BANG, list);
      return list[idx].soHienTai;
    }
    return 0;
  }
};

export const QuyetDinhService = {
  getAll: () => getLocal<QuyetDinhTotNghiep>(KEYS.QUYET_DINH),
  add: (data: Omit<QuyetDinhTotNghiep, 'id'>) => {
    const list = QuyetDinhService.getAll();
    const newItem = { ...data, id: generateId() };
    setLocal(KEYS.QUYET_DINH, [...list, newItem]);
    return newItem;
  },
  update: (id: string, data: Partial<Omit<QuyetDinhTotNghiep, 'id'>>) => {
    const list = QuyetDinhService.getAll();
    const idx = list.findIndex(x => x.id === id);
    if (idx > -1) {
      list[idx] = { ...list[idx], ...data };
      setLocal(KEYS.QUYET_DINH, list);
    }
  },
  delete: (id: string) => {
    const list = QuyetDinhService.getAll().filter(x => x.id !== id);
    setLocal(KEYS.QUYET_DINH, list);
  }
};

export const CauHinhService = {
  getAll: () => getLocal<CauHinhBieuMau>(KEYS.CAU_HINH),
  add: (data: Omit<CauHinhBieuMau, 'id'>) => {
    const list = CauHinhService.getAll();
    const newItem = { ...data, id: generateId() };
    setLocal(KEYS.CAU_HINH, [...list, newItem]);
    return newItem;
  },
  update: (id: string, data: Partial<Omit<CauHinhBieuMau, 'id'>>) => {
    const list = CauHinhService.getAll();
    const idx = list.findIndex(x => x.id === id);
    if (idx > -1) {
      list[idx] = { ...list[idx], ...data };
      setLocal(KEYS.CAU_HINH, list);
    }
  },
  delete: (id: string) => {
    const list = CauHinhService.getAll().filter(x => x.id !== id);
    setLocal(KEYS.CAU_HINH, list);
  }
};

export const VanBangService = {
  getAll: () => getLocal<ThongTinVanBang>(KEYS.VAN_BANG),
  add: (data: Omit<ThongTinVanBang, 'id' | 'soVaoSo'>) => {
    const list = VanBangService.getAll();
    const quyetDinh = QuyetDinhService.getAll().find(q => q.id === data.idQuyetDinh);
    if (!quyetDinh) throw new Error('Không tìm thấy Quyết định tốt nghiệp');

    const soVaoSo = SobaVanBangService.incrementSoVaoSo(quyetDinh.idSoVanBang);

    const newItem = { ...data, id: generateId(), soVaoSo };
    setLocal(KEYS.VAN_BANG, [...list, newItem]);
    return newItem;
  },
  update: (id: string, data: Partial<Omit<ThongTinVanBang, 'id' | 'soVaoSo'>>) => {
    const list = VanBangService.getAll();
    const idx = list.findIndex(x => x.id === id);
    if (idx > -1) {
      list[idx] = { ...list[idx], ...data };
      setLocal(KEYS.VAN_BANG, list);
    }
  },
  delete: (id: string) => {
    const list = VanBangService.getAll().filter(x => x.id !== id);
    setLocal(KEYS.VAN_BANG, list);
  }
};

export const TraCuuStatService = {
  getAll: () => getLocal<TraCuuStat>(KEYS.TRA_CUU_STAT),
  increment: (idQuyetDinh: string) => {
    const list = TraCuuStatService.getAll();
    const idx = list.findIndex(x => x.idQuyetDinh === idQuyetDinh);
    if (idx > -1) {
      list[idx].soLuot += 1;
    } else {
      list.push({ idQuyetDinh, soLuot: 1 });
    }
    setLocal(KEYS.TRA_CUU_STAT, list);
  }
};
