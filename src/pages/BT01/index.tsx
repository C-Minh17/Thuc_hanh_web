import { Button, Input, message, Popconfirm, Table } from "antd"
import { useState } from "react"
import FormBT from "./components/form"
import { render } from "react-dom"
import { DeleteOutlined } from "@ant-design/icons"

const mockdata = [
  { id: 1, name: 'Laptop Dell XPS 13', price: 25000000, quantity: 10 },
  { id: 2, name: 'iPhone 15 Pro Max', price: 30000000, quantity: 15 },
  { id: 3, name: 'Samsung Galaxy S24', price: 22000000, quantity: 20 },
  { id: 4, name: 'iPad Air M2', price: 18000000, quantity: 12 },
  { id: 5, name: 'MacBook Air M3', price: 28000000, quantity: 8 }
]

const BaiTap01 = () => {
  const [data, setData] = useState(mockdata)
  const [dataId, setDataId] = useState<any>({})
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [search, setSearch] = useState<string>("")


  const filteredData = data.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  )
  const columns = [
    {
      title: "id",
      dataIndex: "id",
      key: "id"
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'price',
      dataIndex: 'price',
      key: 'price',
    },
    {
      title: 'quantity',
      dataIndex: 'quantity',
      key: 'quantity',
    },
    {
      dataIndex: 'quantity',
      render: (_: any, record: any) => (
        <>
          <Popconfirm
            title="Are you sure to delete this column?"
            onConfirm={() => {
              const dataDelete = data.filter(item => item.id !== record.id)
              setData(dataDelete)
              message.success("xóa thành công")
            }}
            onCancel={() => { }}
            okText="Yes"
            cancelText="No"
          >
            <Button >
              <DeleteOutlined />
            </Button>
          </Popconfirm>
          <Button onClick={() => {
            setDataId(record)
            setIsOpen(true)
          }}>
            sửa
          </Button>
        </>
      )
    },
  ]
  return (
    <>
      <h1>BT01</h1>
      <div style={{ margin: 20 }}>
        <Button
          onClick={() => setIsOpen(true)}
          type="primary"
        >Thêm mới</Button>
      </div>
      <div style={{ textAlign: "end" }}>
        <Input
          style={{ width: "300px", margin: 10 }}
          placeholder="tìm kiếm theo tên"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          allowClear
        />
      </div>
      <Table dataSource={filteredData} columns={columns} />;
      <FormBT isOpen={isOpen} setIsOpen={setIsOpen} setData={setData} data={data} dataId={dataId} setDataId={setDataId} />
    </>
  )
}

export default BaiTap01