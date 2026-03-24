import { useState, useEffect } from 'react';
import { Card, Form, Input, InputNumber, Button, Row, Col, Table, message, Tabs, Statistic } from 'antd';
import { VanBangService, CauHinhService, QuyetDinhService, TraCuuStatService, ThongTinVanBang, CauHinhBieuMau, QuyetDinhTotNghiep, TraCuuStat } from '../services';
import moment from 'moment';

const { TabPane } = Tabs;

const TraCuuVanBang = () => {
  const [data, setData] = useState<ThongTinVanBang[]>([]);
  const [cauHinhs, setCauHinhs] = useState<CauHinhBieuMau[]>([]);
  const [quyetDinhs, setQuyetDinhs] = useState<QuyetDinhTotNghiep[]>([]);
  const [traCuuStats, setTraCuuStats] = useState<TraCuuStat[]>([]);

  const [searchResults, setSearchResults] = useState<ThongTinVanBang[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [form] = Form.useForm();

  const loadData = () => {
    setData(VanBangService.getAll());
    setCauHinhs(CauHinhService.getAll());
    setQuyetDinhs(QuyetDinhService.getAll());
    setTraCuuStats(TraCuuStatService.getAll());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSearch = (values: any) => {
    const filledFields = Object.values(values).filter(v => v !== undefined && v !== null && v !== '');
    if (filledFields.length < 2) {
      message.error('Vui lòng nhập ít nhất 2 tham số để tra cứu!');
      return;
    }

    let results = data;

    if (values.soHieuVanBang) {
      results = results.filter(r => r.soHieuVanBang.toLowerCase().includes(values.soHieuVanBang.toLowerCase()));
    }
    if (values.soVaoSo) {
      results = results.filter(r => r.soVaoSo === values.soVaoSo);
    }
    if (values.maSinhVien) {
      results = results.filter(r => r.maSinhVien.toLowerCase().includes(values.maSinhVien.toLowerCase()));
    }
    if (values.hoTen) {
      results = results.filter(r => r.hoTen.toLowerCase().includes(values.hoTen.toLowerCase()));
    }
    if (values.ngaySinh) {
      results = results.filter(r => r.ngaySinh === values.ngaySinh.toISOString());
    }

    setSearchResults(results);
    setHasSearched(true);

    const decisionsTraced = new Set<string>();
    results.forEach(r => decisionsTraced.add(r.idQuyetDinh));

    decisionsTraced.forEach(idQd => {
      TraCuuStatService.increment(idQd);
    });

    if (decisionsTraced.size > 0) {
      setTraCuuStats(TraCuuStatService.getAll());
    }
  };

  const dynamicColumns = cauHinhs.map(c => ({
    title: c.tenTruong,
    key: `dynamic_${c.id}`,
    render: (_: any, record: ThongTinVanBang) => {
      const val = record.dynamicFields ? record.dynamicFields[c.id] : '';
      if (!val) return '';
      if (c.kieuDuLieu === 'Date') return moment(val).format('DD/MM/YYYY');
      return val;
    }
  }));

  const columns = [
    { title: 'Số vào sổ', dataIndex: 'soVaoSo', key: 'soVaoSo' },
    { title: 'Số hiệu VB', dataIndex: 'soHieuVanBang', key: 'soHieuVanBang' },
    { title: 'MSV', dataIndex: 'maSinhVien', key: 'maSinhVien' },
    { title: 'Họ và tên', dataIndex: 'hoTen', key: 'hoTen' },
    {
      title: 'Ngày sinh',
      dataIndex: 'ngaySinh',
      key: 'ngaySinh',
      render: (val: string) => val ? moment(val).format('DD/MM/YYYY') : ''
    },
    ...dynamicColumns,
    {
      title: 'Quyết định',
      key: 'quyetDinh',
      render: (_: any, record: ThongTinVanBang) => {
        const qd = quyetDinhs.find(q => q.id === record.idQuyetDinh);
        return qd ? `Số ${qd.soQuyetDinh}` : '';
      }
    }
  ];

  const getStatInfo = (idQuyetDinh: string) => {
    const stat = traCuuStats.find(s => s.idQuyetDinh === idQuyetDinh);
    return stat ? stat.soLuot : 0;
  };

  return (
    <Tabs defaultActiveKey="1">
      <TabPane tab="Tra cứu văn bằng" key="1">
        <Card title="Nhập thông tin tra cứu (Yêu cầu ít nhất 2 tham số)" style={{ marginBottom: 16 }}>
          <Form form={form} onFinish={handleSearch} layout="vertical">
            <Row gutter={16}>
              <Col span={8}>
                <Form.Item name="soHieuVanBang" label="Số hiệu văn bằng">
                  <Input placeholder="Nhập số hiệu" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="soVaoSo" label="Số vào sổ">
                  <InputNumber style={{ width: '100%' }} placeholder="Nhập số vào sổ" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="maSinhVien" label="Mã sinh viên">
                  <Input placeholder="Nhập mã sinh viên" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="hoTen" label="Họ tên">
                  <Input placeholder="Nhập họ tên" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="ngaySinh" label="Ngày sinh (tuyệt đối)">
                  <Input placeholder="Nhập ngày sinh vd: 2000-01-01" disabled />
                </Form.Item>
              </Col>
            </Row>
            <Button type="primary" htmlType="submit">Tra cứu</Button>
            <Button style={{ marginLeft: 8 }} onClick={() => { form.resetFields(); setSearchResults([]); setHasSearched(false); }}>Làm lại</Button>
          </Form>
        </Card>

        {hasSearched && (
          <Card title={`Kết quả tra cứu (${searchResults.length} học viên)`}>
            <Table columns={columns} dataSource={searchResults} rowKey="id" pagination={false} scroll={{ x: 1000 }} />
          </Card>
        )}
      </TabPane>

      <TabPane tab="Thống kê lượt tra cứu" key="2">
        <Card title="Tổng số lượt tra cứu theo Quyết định tốt nghiệp">
          <Row gutter={[16, 16]}>
            {quyetDinhs.map(qd => (
              <Col span={8} key={qd.id}>
                <Card bordered={false} style={{ background: '#fafafa' }}>
                  <Statistic
                    title={`Quyết định: ${qd.soQuyetDinh}`}
                    value={getStatInfo(qd.id)}
                    suffix="lượt"
                  />
                  <div style={{ fontSize: '12px', color: '#888', marginTop: 8 }}>
                    Ngày BH: {qd.ngayBanHanh ? moment(qd.ngayBanHanh).format('DD/MM/YYYY') : 'N/A'}
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        </Card>
      </TabPane>
    </Tabs>
  );
};

export default TraCuuVanBang;
