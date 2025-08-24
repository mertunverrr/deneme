import { Button, Card, Form, Input, Modal, Select, Space } from "antd";
import React from "react";

const CreateBill = ({ isModalOpen, setIsModalOpen }) => {
  const onFinish = (values) => {
    console.log("Success:", values);
  };

  return (
    <Modal
      title="Fatura Oluştur"
      footer={false}
      closable={{ "aria-label": "Custom Close Button" }}
      open={isModalOpen}
      onCancel={() => setIsModalOpen(false)}
      onFinish={onFinish}
    >
      <Form layout="vertical">
        <Form.Item
          label="Müşteri Adı"
          name={"customerName"}
          rules={[{ required: true, message: "Lütfen bir isim giriniz!" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Telefon Numarası"
          name={"telNo"}
          rules={[
            {
              required: true,
              message: "Lütfen bir telefon numarası giriniz!",
            },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Ödeme Yöntemi"
          name={"paymentMethod"}
          rules={[
            { required: true, message: "Lütfen bir ödeme  yöntemi seçiniz!" },
          ]}
        >
          <Select placeholder="Bir ödeme yöntemi seçiniz">
            <Select.Option value="Nakit">Nakit</Select.Option>
            <Select.Option value="Kredi Kartı">Kredi Kartı</Select.Option>
          </Select>
        </Form.Item>
        <div className="cart-total flex flex-col w-full">
          <Space direction="vertical" size={16}>
            <Card className="">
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
              <div className="flex justify-end">
                <Button
                  className="mt-2 justify-end"
                  type="primary"
                  size="medium"
                  htmlType="submit"
                >
                  Sipariş Oluştur
                </Button>
              </div>
            </Card>
          </Space>
        </div>
      </Form>
    </Modal>
  );
};

export default CreateBill;
