import { useState, useEffect } from 'react';
import { Row, Col, Spin, Empty, Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { pollService } from '../services/auth';
import PollCard from '../components/PollCard';

const PollList = () => {
    const [polls, setPolls] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchPolls();
    }, []);

    const fetchPolls = async () => {
        try {
            const data = await pollService.getAllPolls();
            setPolls(data);
        } catch (error) {
            console.error('Error fetching polls:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: 'calc(100vh - 64px)'
            }}>
                <Spin size="large" />
            </div>
        );
    }

    return (
        <div style={{
            padding: '40px 50px',
            minHeight: 'calc(100vh - 64px)',
            background: '#f5f5f5'
        }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '30px'
            }}>
                <h1 style={{ margin: 0, fontSize: '32px', fontWeight: 'bold' }}>
                    All Polls
                </h1>
                <Button
                    type="primary"
                    size="large"
                    icon={<PlusOutlined />}
                    onClick={() => navigate('/polls/create')}
                    style={{
                        borderRadius: '8px',
                        height: '45px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none'
                    }}
                >
                    Create New Poll
                </Button>
            </div>

            {polls.length === 0 ? (
                <Empty
                    description="No polls available. Create your first poll!"
                    style={{ marginTop: '60px' }}
                >
                    <Button
                        type="primary"
                        onClick={() => navigate('/polls/create')}
                        style={{ borderRadius: '8px' }}
                    >
                        Create Poll
                    </Button>
                </Empty>
            ) : (
                <Row gutter={[24, 24]}>
                    {polls.map((poll) => (
                        <Col xs={24} sm={12} lg={8} key={poll.id}>
                            <PollCard poll={poll} />
                        </Col>
                    ))}
                </Row>
            )}
        </div>
    );
};

export default PollList;
