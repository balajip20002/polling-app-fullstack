import { useState } from 'react';
import { Form, Input, Button, Card, message, Space } from 'antd';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { pollService } from '../services/auth';

const CreatePoll = () => {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const [form] = Form.useForm();

    const onFinish = async (values) => {
        if (values.options.length < 2) {
            message.error('Please add at least 2 options!');
            return;
        }

        setLoading(true);
        try {
            await pollService.createPoll({
                question: values.question,
                options: values.options
            });
            message.success('Poll created successfully!');
            navigate('/polls');
        } catch (error) {
            message.error(error.response?.data?.message || 'Failed to create poll');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: 'calc(100vh - 64px)',
            padding: '40px 20px',
            background: '#f5f5f5',
            display: 'flex',
            justifyContent: 'center'
        }}>
            <Card
                style={{
                    width: '100%',
                    maxWidth: '700px',
                    borderRadius: '16px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
                }}
            >
                <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '30px' }}>
                    Create New Poll
                </h1>

                <Form
                    form={form}
                    name="create_poll"
                    onFinish={onFinish}
                    layout="vertical"
                    initialValues={{ options: ['', ''] }}
                >
                    <Form.Item
                        label={<span style={{ fontSize: '16px', fontWeight: '600' }}>Poll Question</span>}
                        name="question"
                        rules={[
                            { required: true, message: 'Please enter your poll question!' },
                            { max: 500, message: 'Question must not exceed 500 characters!' }
                        ]}
                    >
                        <Input.TextArea
                            placeholder="What would you like to ask?"
                            rows={3}
                            style={{ borderRadius: '8px', fontSize: '16px' }}
                        />
                    </Form.Item>

                    <Form.Item label={<span style={{ fontSize: '16px', fontWeight: '600' }}>Options</span>}>
                        <Form.List
                            name="options"
                            rules={[
                                {
                                    validator: async (_, options) => {
                                        if (!options || options.length < 2) {
                                            return Promise.reject(new Error('At least 2 options required'));
                                        }
                                    },
                                },
                            ]}
                        >
                            {(fields, { add, remove }, { errors }) => (
                                <>
                                    {fields.map((field, index) => (
                                        <Form.Item
                                            required={false}
                                            key={field.key}
                                        >
                                            <Space style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                                                <Form.Item
                                                    {...field}
                                                    validateTrigger={['onChange', 'onBlur']}
                                                    rules={[
                                                        {
                                                            required: true,
                                                            whitespace: true,
                                                            message: 'Please input option text or delete this field.',
                                                        },
                                                    ]}
                                                    noStyle
                                                >
                                                    <Input
                                                        placeholder={`Option ${index + 1}`}
                                                        style={{ width: '550px', borderRadius: '8px' }}
                                                    />
                                                </Form.Item>
                                                {fields.length > 2 && (
                                                    <MinusCircleOutlined
                                                        onClick={() => remove(field.name)}
                                                        style={{ fontSize: '20px', color: '#ff4d4f' }}
                                                    />
                                                )}
                                            </Space>
                                        </Form.Item>
                                    ))}
                                    <Form.Item>
                                        <Button
                                            type="dashed"
                                            onClick={() => add()}
                                            icon={<PlusOutlined />}
                                            style={{ width: '100%', borderRadius: '8px', height: '40px' }}
                                        >
                                            Add Option
                                        </Button>
                                        <Form.ErrorList errors={errors} />
                                    </Form.Item>
                                </>
                            )}
                        </Form.List>
                    </Form.Item>

                    <Form.Item>
                        <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
                            <Button
                                onClick={() => navigate('/polls')}
                                size="large"
                                style={{ borderRadius: '8px' }}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="primary"
                                htmlType="submit"
                                loading={loading}
                                size="large"
                                style={{
                                    borderRadius: '8px',
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    border: 'none'
                                }}
                            >
                                Create Poll
                            </Button>
                        </Space>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
};

export default CreatePoll;
