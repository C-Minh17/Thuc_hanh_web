import { useEffect } from 'react';
import { Form, Input, Select, InputNumber, Row, Col, Button, message } from 'antd';
import { Course, CourseStatus, INSTRUCTORS } from './mockdata';

const { Option } = Select;

interface Props {
  initialValues?: Course | null;
  setShowEdit: (value: boolean) => void;
  edit?: boolean;
  courses: Course[];
  setCourses: (courses: Course[]) => void;
}

const CourseForm = (props: Props) => {
  const { initialValues, setShowEdit, edit, courses, setCourses } = props;
  const [form] = Form.useForm();

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue(initialValues);
    } else {
      form.resetFields();
    }
  }, [initialValues, form]);

  const onFinish = (values: any) => {
    try {
      if (edit && initialValues) {
        const updatedCourses = courses.map((c) =>
          c.id === initialValues.id ? { ...initialValues, ...values } : c
        );
        setCourses(updatedCourses);
        message.success('Cập nhật thông tin khóa học thành công');
      } else {
        const newCourse: Course = {
          ...values,
          id: `C${String(Date.now()).slice(-4)}`,
        };
        setCourses([...courses, newCourse]);
        message.success('Thêm mới khóa học thành công');
      }

      form.resetFields();
      setShowEdit(false);
    } catch (err) {
      console.log(err);
      message.error('Có lỗi xảy ra, vui lòng thử lại');
    }
  };

  return (
    <Form
      form={form}
      onFinish={onFinish}
      layout="vertical"
    >
      <Form.Item
        name="name"
        label="Tên khóa học"
        rules={[
          { required: true, message: 'Vui lòng nhập tên khóa học!' },
          { max: 100, message: 'Tên khóa học không được vượt quá 100 ký tự!' },
          {
            validator: (_, value) => {
              if (!value) return Promise.resolve();
              // Kiểm tra trùng tên khóa học
              const isDuplicate = courses.some(
                (c) =>
                  c.name.trim().toLowerCase() === value.trim().toLowerCase() &&
                  c.id !== initialValues?.id
              );
              if (isDuplicate) {
                return Promise.reject(new Error('Tên khóa học đã tồn tại!'));
              }
              return Promise.resolve();
            },
          },
        ]}
      >
        <Input placeholder="Nhập tên khóa học" />
      </Form.Item>

      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            name="instructor"
            label="Giảng viên"
            rules={[{ required: true, message: 'Vui lòng chọn giảng viên!' }]}
          >
            <Select placeholder="Chọn giảng viên">
              {INSTRUCTORS.map((inst) => (
                <Option key={inst} value={inst}>
                  {inst}
                </Option>
              ))}
            </Select>
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            name="status"
            label="Trạng thái"
            rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}
          >
            <Select placeholder="Chọn trạng thái">
              {Object.values(CourseStatus).map((status) => (
                <Option key={status} value={status}>
                  {status}
                </Option>
              ))}
            </Select>
          </Form.Item>
        </Col>
      </Row>

      <Form.Item
        name="studentCount"
        label="Số lượng học viên"
        rules={[{ required: true, message: 'Vui lòng nhập số lượng học viên!' }]}
        initialValue={0}
      >
        <InputNumber min={0} style={{ width: '100%' }} placeholder="Nhập số lượng" />
      </Form.Item>

      <Form.Item
        name="description"
        label="Mô tả khóa học (HTML)"
        rules={[{ required: true, message: 'Vui lòng nhập mô tả khóa học!' }]}
      >
        <Input.TextArea rows={5} placeholder="Ví dụ: <h1>Xin chào</h1><p>Nội dung khóa học...</p>" />
      </Form.Item>

      <div className='form-footer' style={{ marginTop: 24, textAlign: 'right' }}>
        <Button onClick={() => setShowEdit(false)} style={{ marginRight: 8 }}>
          Hủy
        </Button>
        <Button type="primary" htmlType="submit">
          {!edit ? 'Thêm mới' : 'Lưu lại'}
        </Button>
      </div>
    </Form>
  );
};

export default CourseForm;
