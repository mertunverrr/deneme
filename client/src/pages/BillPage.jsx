import React, { useState } from "react";
import Header from "../components/Header/Header";
import { Button, Card, Modal, Space, Table } from "antd";
import CreateBill from "../components/cart/CreateBill";
import PrintBill from "../components/bills/PrintBill";

const BillPage = () => {
  const dataSource = [
    {
      key: "1",
      name: "Mike",
      age: 32,
      address: "10 Downing Street",
    },
    {
      key: "2",
      name: "John",
      age: 42,
      address: "10 Downing Street",
    },
  ];
  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Age",
      dataIndex: "age",
      key: "age",
    },
    {
      title: "Address",
      dataIndex: "address",
      key: "address",
    },
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const showModal = () => {
    setIsModalOpen(true);
  };

  return (
    <>
      <Header />
      <h1 className="text-4xl fon-bold text-center mb-5">Faturalar</h1>
      <Table
        dataSource={dataSource}
        columns={columns}
        bordered
        pagination={false}
      />
      <div className="cart-total flex justify-end mt-4">
        <Space direction="vertical" size={16}>
          <Card className="w-72">
            <Button
              className="mt-2 w-full"
              type="primary"
              size="large"
              onClick={showModal}
            >
              Yazdır
            </Button>
          </Card>
        </Space>
      </div>
      <PrintBill isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
    </>
  );
};

export default BillPage;
