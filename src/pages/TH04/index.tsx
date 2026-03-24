import { Card, Tabs } from 'antd';
import { PageContainer } from '@ant-design/pro-layout';
import SoVanBang from './components/SoVanBang';
import QuyetDinhTotNghiep from './components/QuyetDinhTotNghiep';
import CauHinhBieuMau from './components/CauHinhBieuMau';
import ThongTinVanBang from './components/ThongTinVanBang';
import TraCuu from './components/TraCuu';

const { TabPane } = Tabs;

const TH04 = () => {
  return (
    <PageContainer title="Quản lý hệ thống văn bằng chứng chỉ (TH04)">
      <Card bordered={false}>
        <Tabs defaultActiveKey="1" size="large">
          <TabPane tab="Sổ văn bằng" key="1">
            <SoVanBang />
          </TabPane>
          <TabPane tab="Quyết định tốt nghiệp" key="2">
            <QuyetDinhTotNghiep />
          </TabPane>
          <TabPane tab="Cấu hình biểu mẫu" key="3">
            <CauHinhBieuMau />
          </TabPane>
          <TabPane tab="Thông tin văn bằng" key="4">
            <ThongTinVanBang />
          </TabPane>
          <TabPane tab="Tra cứu - Thống kê" key="5">
            <TraCuu />
          </TabPane>
        </Tabs>
      </Card>
    </PageContainer>
  );
};

export default TH04;