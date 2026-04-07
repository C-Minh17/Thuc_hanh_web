import React from 'react';
import { Card, Row, Col, Typography, Alert, Statistic, Progress } from 'antd';
import Chart from 'react-apexcharts';
import { IItinerary, IDestination } from '../data/mockData';

const { Title } = Typography;

interface IBudgetTabProps {
  itinerary: IItinerary;
  destinations: IDestination[];
}

const BudgetTab: React.FC<IBudgetTabProps> = ({ itinerary, destinations }) => {
  let totalFood = 0;
  let totalAccommodation = 0;
  let totalTravel = 0;

  itinerary.days.forEach(day => {
    day.destinations.forEach(destId => {
      const dest = destinations.find(d => d.id === destId);
      if (dest) {
        totalFood += dest.cost.food;
        totalAccommodation += dest.cost.accommodation;
        totalTravel += dest.cost.travel;
      }
    });
  });

  const totalCalculatedCost = totalFood + totalAccommodation + totalTravel;
  const budgetRatio = itinerary.totalBudget > 0 ? (totalCalculatedCost / itinerary.totalBudget) * 100 : 0;
  
  const isOverBudget = totalCalculatedCost > itinerary.totalBudget;

  const chartOptions: ApexCharts.ApexOptions = {
    chart: {
      type: 'donut',
      fontFamily: 'inherit',
    },
    labels: ['Ăn uống', 'Lưu trú', 'Di chuyển'],
    colors: ['#ff9800', '#4caf50', '#2196f3'],
    dataLabels: {
      enabled: true,
      formatter: function (val: number) {
        return val.toFixed(1) + "%";
      }
    },
    legend: {
      position: 'bottom'
    },
    tooltip: {
      y: {
        formatter: function(value) {
          return value.toLocaleString() + ' VNĐ';
        }
      }
    }
  };

  const chartSeries = [totalFood, totalAccommodation, totalTravel];

  return (
    <div style={{ padding: '24px 0' }}>
      <Title level={3} style={{ marginBottom: 24 }}>Phân bổ ngân sách</Title>
      
      {totalCalculatedCost === 0 ? (
        <Alert
          message="Chưa có dữ liệu"
          description="Lịch trình của bạn chưa có điểm đến nào. Hãy thêm điểm đến để xem phân bổ ngân sách."
          type="info"
          showIcon
          style={{ marginBottom: 24 }}
        />
      ) : (
        <>
          {isOverBudget && (
            <Alert
              message="Cảnh báo vượt ngân sách!"
              description={`Tổng chi phí ước tính đã vượt ngân sách của bạn ${(totalCalculatedCost - itinerary.totalBudget).toLocaleString()} VNĐ.`}
              type="error"
              showIcon
              style={{ marginBottom: 24 }}
            />
          )}

          <Row gutter={[24, 24]}>
            <Col xs={24} md={12}>
              <Card title="Cơ cấu chi phí" style={{ height: '100%' }}>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <Chart 
                    options={chartOptions} 
                    series={chartSeries} 
                    type="donut" 
                    width="100%" 
                    height={350} 
                  />
                </div>
              </Card>
            </Col>
            
            <Col xs={24} md={12}>
              <Card title="Tóm tắt ngân sách" style={{ height: '100%' }}>
                <Row gutter={[16, 24]}>
                  <Col span={12}>
                     <Statistic title="Ngân sách (VNĐ)" value={itinerary.totalBudget} precision={0} />
                  </Col>
                  <Col span={12}>
                     <Statistic 
                        title="Ước tính đã chi (VNĐ)" 
                        value={totalCalculatedCost} 
                        precision={0} 
                        valueStyle={{ color: isOverBudget ? '#f5222d' : '#52c41a' }}
                     />
                  </Col>
                  
                  <Col span={24}>
                    <div style={{ marginBottom: 8 }}>Mức độ sử dụng ngân sách</div>
                    <Progress 
                      percent={Math.min(parseFloat(budgetRatio.toFixed(1)), 100)} 
                      status={isOverBudget ? 'exception' : 'active'} 
                      strokeColor={{
                        '0%': '#108ee9',
                        '100%': isOverBudget ? '#f5222d' : '#87d068',
                      }}
                    />
                  </Col>
                </Row>
              </Card>
            </Col>
          </Row>
        </>
      )}
    </div>
  );
};

export default BudgetTab;
