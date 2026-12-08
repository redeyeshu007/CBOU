'use client';

import { useState } from 'react';
import { App, Button, Form, Input, Modal } from 'antd';
import { MailOutlined, PhoneOutlined, UserOutlined } from '@ant-design/icons';
import styles from './NewsTicker.module.css';

interface JoinFormValues {
  name: string;
  email: string;
  phone: string;
}

export function JoinWithUsButton() {
  const { message } = App.useApp();
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm<JoinFormValues>();

  const handleClose = () => {
    setOpen(false);
    form.resetFields();
  };

  const handleSubmit = (values: JoinFormValues) => {
    message.success(
      `Thank you, ${values.name.trim()}. Your request to join Canara Bank Employees' Union has been recorded.`,
    );
    handleClose();
  };

  return (
    <>
      <button type="button" className={styles.contactBtn} onClick={() => setOpen(true)}>
        JOIN WITH US
      </button>

      <Modal
        open={open}
        onCancel={handleClose}
        title="Join With Us — Canara Bank Employees' Union"
        footer={null}
        destroyOnHidden
      >
        <p style={{ margin: '0 0 18px', color: '#666666', fontSize: 14, lineHeight: 1.5 }}>
          Share your contact details below and our union representatives will get in touch with you.
        </p>

        <Form form={form} layout="vertical" onFinish={handleSubmit} requiredMark="optional">
          <Form.Item
            name="name"
            label="Full Name"
            rules={[
              { required: true, message: 'Please enter your full name' },
              { min: 2, message: 'Name must be at least 2 characters' },
            ]}
          >
            <Input
              prefix={<UserOutlined style={{ color: '#777777' }} aria-hidden="true" />}
              placeholder="Enter your full name"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email Address"
            rules={[
              { required: true, message: 'Please enter your email address' },
              { type: 'email', message: 'Please enter a valid email address' },
            ]}
          >
            <Input
              type="email"
              prefix={<MailOutlined style={{ color: '#777777' }} aria-hidden="true" />}
              placeholder="Enter your email address"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="phone"
            label="Phone Number"
            rules={[
              { required: true, message: 'Please enter your phone number' },
              {
                pattern: /^[+\d\s()-]{8,18}$/,
                message: 'Please enter a valid phone number',
              },
            ]}
          >
            <Input
              type="tel"
              prefix={<PhoneOutlined style={{ color: '#777777' }} aria-hidden="true" />}
              placeholder="Enter your phone number"
              size="large"
            />
          </Form.Item>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
            <Button onClick={handleClose}>Cancel</Button>
            <Button
              type="primary"
              htmlType="submit"
              style={{ backgroundColor: '#9F131B', borderColor: '#9F131B' }}
            >
              Submit
            </Button>
          </div>
        </Form>
      </Modal>
    </>
  );
}
