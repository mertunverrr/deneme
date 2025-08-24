import { Button, Card, Form, Input, Modal, Select, Space } from "antd";
import React from "react";

const PrintBill = ({ isModalOpen, setIsModalOpen }) => {
  const onFinish = (values) => {
    console.log("Success:", values);
  };

  return (
    <Modal
      title="Fatura Yazdır"
      footer={false}
      closable={{ "aria-label": "Custom Close Button" }}
      open={isModalOpen}
      onCancel={() => setIsModalOpen(false)}
      onFinish={onFinish}
    >
      Fatura
    </Modal>
  );
};

export default PrintBill;
