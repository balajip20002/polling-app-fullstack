import { Card, Form, Input, Button, message, Typography } from 'antd';
import { MailOutlined, UserOutlined, MessageOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;
const { TextArea } = Input;

const ContactUs = () => {
    const [form] = Form.useForm();

    const handleSubmit = (values) => {
        console.log('Form values:', values);
        message.success('Message sent successfully!');
        form.resetFields();
    };

    return (
        <div style={{
            minHeight: 'calc(100vh - 64px)',
            padding: '40px 20px',
            background: '#f5f5f5',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            <Card
                style={{
                    width: '100%',
                    maxWidth: '600px',
                    borderRadius: '16px',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
                }}
            >
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <MailOutlined style={{ fontSize: '48px', color: '#667eea', marginBottom: '16px' }} />
                    <Title level={2} style={{ marginBottom: '8px' }}>
                        Contact Us
                    </Title>
                    <Paragraph style={{ color: '#666', fontSize: '16px' }}>
                        Have questions? We'd love to hear from you!
                    </Paragraph>
                </div>

                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleSubmit}
                    requiredMark={false}
                >
                    <Form.Item
                        name="name"
                        label="Name"
                        rules={[
                            { required: true, message: 'Please enter your name' },
                            { min: 2, message: 'Name must be at least 2 characters' }
                        ]}
                    >
                        <Input
                            prefix={<UserOutlined style={{ color: '#667eea' }} />}
                            placeholder="Enter your name"
                            size="large"
                            style={{ borderRadius: '8px' }}
                        />
                    </Form.Item>

                    <Form.Item
                        name="email"
                        label="Email"
                        rules={[
                            { required: true, message: 'Please enter your email' },
                            { type: 'email', message: 'Please enter a valid email' }
                        ]}
                    >
                        <Input
                            prefix={<MailOutlined style={{ color: '#667eea' }} />}
                            placeholder="Enter your email"
                            size="large"
                            style={{ borderRadius: '8px' }}
                        />
                    </Form.Item>

                    <Form.Item
                        name="message"
                        label="Message"
                        rules={[
                            { required: true, message: 'Please enter your message' },
                            { min: 10, message: 'Message must be at least 10 characters' }
                        ]}
                    >
                        <TextArea
                            prefix={<MessageOutlined style={{ color: '#667eea' }} />}
                            placeholder="Enter your message"
                            rows={6}
                            style={{ borderRadius: '8px' }}
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button
                            type="primary"
                            htmlType="submit"
                            size="large"
                            block
                            style={{
                                borderRadius: '8px',
                                height: '45px',
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                border: 'none',
                                fontSize: '16px',
                                fontWeight: '500'
                            }}
                        >
                            Send Message
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
};

export default ContactUs;
