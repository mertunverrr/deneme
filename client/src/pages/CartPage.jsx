import React, { useState } from "react";
import Header from "../components/Header/Header";
import { Button, Card, Modal, Space, Table } from "antd";
import CreateBill from "../components/cart/CreateBill";

const CartPage = () => {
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
      <Table
        dataSource={dataSource}
        columns={columns}
        bordered
        pagination={false}
      />
      <div className="cart-total flex justify-end mt-4">
        <Space direction="vertical" size={16}>
          <Card className="w-72">
            <div className="flex justify-between">
              <span>Ara Toplam</span>
              <span>594.00₺</span>
            </div>
            <div className="flex justify-between text-xs">
              <span>KDV</span>
              <span className="text-red-600">110.20₺</span>
            </div>
            <div className="flex justify-between font-semibold my-2">
              <span>Toplam</span>
              <span>704.20₺</span>
            </div>
            <Button
              className="mt-2 w-full"
              type="primary"
              size="large"
              onClick={showModal}
            >
              Sipariş Oluştur
            </Button>
          </Card>
        </Space>
      </div>
      <CreateBill isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
    </>
  );
};

export default CartPage;
