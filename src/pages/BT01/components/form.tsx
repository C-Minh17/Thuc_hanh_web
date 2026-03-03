import { Button, Form, Input, message, Modal, Space } from "antd"
import { useEffect } from "react";

interface IFormBT {
  data: any,
  setData: (a: any) => void,
  isOpen: boolean,
  setIsOpen: (a: boolean) => void,
  dataId?: any,
  setDataId?: (a: any) => void
}
const FormBT = ({ data, isOpen, setIsOpen, setData, dataId, setDataId }: IFormBT) => {
  const [form] = Form.useForm();

  const onFinish = (e: any) => {
    setIsOpen(false)
    if (!dataId) {
      setData([...data, e])
      message.success("tạo mới thành công")
    } else {

    }
    form.resetFields()

    setDataId?.({});
  };

  const onFill = () => {
    setIsOpen(false)
    form.resetFields()
    setDataId?.({})
  };
  useEffect(() => {
    console.log(dataId)
  }, [dataId])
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
        initialValues={dataId}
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