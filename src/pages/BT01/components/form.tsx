import { Button, Form, Input, message, Modal, Space } from "antd"

interface IFormBT {
  data: any,
  setData: (a: any) => void,
  isOpen: boolean,
  setIsOpen: (a: boolean) => void,
}
const FormBT = ({ data, isOpen, setIsOpen, setData }: IFormBT) => {
  const [form] = Form.useForm();

  const onFinish = (e: any) => {
    setIsOpen(false)
    setData([...data, e])
    message.success("tạo mới thành công")
    form.resetFields()
  };

  const onFill = () => {
    setIsOpen(false)
  };
  return (
    <Modal
      title="Form bt01"
      onOk={() => { }}
      onCancel={onFill}
      visible={isOpen}
      footer={false}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        autoComplete="off"
      >
        <Form.Item
          name="id"
          label="id"
          rules={[{ required: true }]}
        >
          <Input placeholder="input placeholder" />
        </Form.Item>
        <Form.Item
          name="name"
          label="name"
          rules={[{ required: true }]}
        >
          <Input placeholder="input placeholder" />
        </Form.Item>
        <Form.Item
          name="price"
          label="price"
          rules={[{ required: true }]}
        >
          <Input placeholder="input placeholder" />
        </Form.Item>
        <Form.Item
          name="quantity"
          label="quantity"
          rules={[{ required: true }]}
        >
          <Input placeholder="input placeholder" />
        </Form.Item>
        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit">
              tạo
            </Button>
            <Button htmlType="button" onClick={onFill}>
              hủy
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default FormBT