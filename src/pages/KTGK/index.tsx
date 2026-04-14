import React, { useState, useMemo } from 'react';
import { Table, Button, Input, Select, Space, Popconfirm, message, Tag, Card, Row, Col, Modal } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-layout';

import { Course, CourseStatus, INSTRUCTORS, initialCourses } from './components/mockdata';
import CourseForm from './components/form';

const { Option } = Select;

const CourseManagement = () => {
  const [courses, setCourses] = useState<Course[]>(initialCourses);

  const [searchText, setSearchText] = useState('');
  const [filterInstructor, setFilterInstructor] = useState<string | undefined>(undefined);
  const [filterStatus, setFilterStatus] = useState<CourseStatus | undefined>(undefined);

  const [showEdit, setShowEdit] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  const filteredCourses = useMemo(() => {
    return courses.filter((c) => {
      const matchName = c.name.toLowerCase().includes(searchText.toLowerCase());
      const matchInstructor = filterInstructor ? c.instructor === filterInstructor : true;
      const matchStatus = filterStatus ? c.status === filterStatus : true;
      return matchName && matchInstructor && matchStatus;
    });
  }, [courses, searchText, filterInstructor, filterStatus]);

  const handleAdd = () => {
    setEditingCourse(null);
    setShowEdit(true);
  };

  const handleEdit = (record: Course) => {
    setEditingCourse(record);
    setShowEdit(true);
  };

  const handleDelete = (record: Course) => {
    if (record.studentCount > 0) {
      message.error('Chỉ có thể xóa khóa học chưa có học viên!');
      return;
    }
    setCourses(courses.filter((c) => c.id !== record.id));
    message.success('Xóa khóa học thành công!');
  };

  const columns = [
    {
      title: 'Mã KH',
      dataIndex: 'id',
      key: 'id',
      width: '10%',
    },
    {
      title: 'Tên khóa học',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Giảng viên',
      dataIndex: 'instructor',
      key: 'instructor',
    },
    {
      title: 'Số học viên',
      dataIndex: 'studentCount',
      key: 'studentCount',
      sorter: (a: Course, b: Course) => a.studentCount - b.studentCount,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: CourseStatus) => {
        let color = 'default';
        if (status === CourseStatus.OPEN) color = 'green';
        else if (status === CourseStatus.PAUSED) color = 'warning';
        else if (status === CourseStatus.ENDED) color = 'error';
        return <Tag color={color}>{status}</Tag>;
      },
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: Course) => {
        const canDelete = record.studentCount === 0;

        return (
          <Space size="middle">
            <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)} style={{ padding: 0 }}>
              Sửa
            </Button>

            {canDelete ? (
              <Popconfirm
                title="Xác nhận xóa"
                onConfirm={() => handleDelete(record)}
                okText="Xóa"
                cancelText="Hủy"
                okButtonProps={{ danger: true }}
              >
                <Button
                  type="link"
                  danger
                  icon={<DeleteOutlined />}
                  style={{ padding: 0 }}
                >
                  Xóa
                </Button>
              </Popconfirm>
            ) : (
              <Button
                type="link"
                danger
                disabled
                icon={<DeleteOutlined />}
                style={{ padding: 0 }}
                title="Không thể xóa khóa học đã có học viên"
              >
                Xóa
              </Button>
            )}
          </Space>
        );
      },
    },
  ];

  return (
    <PageContainer title="Quản lý Khóa học Online">
      <Card>
        <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
          <Col xs={24} sm={8} md={8}>
            <Input
              placeholder="Tìm kiếm theo tên khóa học..."
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={12} sm={6} md={5}>
            <Select
              style={{ width: '100%' }}
              placeholder="Lọc theo giảng viên"
              allowClear
              value={filterInstructor}
              onChange={(value) => setFilterInstructor(value)}
            >
              {INSTRUCTORS.map((inst) => (
                <Option key={inst} value={inst}>
                  {inst}
                </Option>
              ))}
            </Select>
          </Col>
          <Col xs={12} sm={6} md={5}>
            <Select
              style={{ width: '100%' }}
              placeholder="Lọc theo trạng thái"
              allowClear
              value={filterStatus}
              onChange={(value) => setFilterStatus(value)}
            >
              {Object.values(CourseStatus).map((status) => (
                <Option key={status} value={status}>
                  {status}
                </Option>
              ))}
            </Select>
          </Col>
          <Col xs={24} sm={4} md={6} style={{ textAlign: 'right' }}>
            <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
              Thêm khóa học
            </Button>
          </Col>
        </Row>

        <Table
          columns={columns}
          dataSource={filteredCourses}
          rowKey="id"
          pagination={{ pageSize: 5 }}
          bordered
        />
      </Card>

      <Modal
        title={editingCourse ? 'Cập nhật khóa học' : 'Thêm mới khóa học'}
        visible={showEdit}
        onCancel={() => setShowEdit(false)}
        footer={null}
        destroyOnClose
        width={750}
      >
        <CourseForm
          initialValues={editingCourse}
          setShowEdit={setShowEdit}
          edit={!!editingCourse}
          courses={courses}
          setCourses={setCourses}
        />
      </Modal>
    </PageContainer>
  );
};

export default CourseManagement;
