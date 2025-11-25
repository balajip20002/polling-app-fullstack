import { useState, useEffect } from 'react';
import { Card, Progress, Button, Spin, Statistic, Row, Col } from 'antd';
import { TrophyOutlined, UserOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';
import { pollService } from '../services/auth';

const PollResults = () => {
    const [poll, setPoll] = useState(null);
    const [loading, setLoading] = useState(true);
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        fetchResults();
    }, [id]);

    const fetchResults = async () => {
        try {
            const data = await pollService.getResults(id);
            setPoll(data);
        } catch (error) {
            console.error('Failed to load results');
            navigate('/polls');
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

    const totalVotes = poll.options.reduce((sum, option) => sum + option.voteCount, 0);
    const maxVotes = Math.max(...poll.options.map(o => o.voteCount));

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const getProgressColor = (voteCount) => {
        if (voteCount === maxVotes && voteCount > 0) {
            return '#52c41a'; // Green for winner
        }
        return '#667eea'; // Purple for others
    };

    return (
        <div style={{
            minHeight: 'calc(100vh - 64px)',
            padding: '40px 20px',
            background: '#f5f5f5',
            display: 'flex',
            justifyContent: 'center'
        }}>
            <div style={{ width: '100%', maxWidth: '800px' }}>
                <Card
                    style={{
                        borderRadius: '16px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                        marginBottom: '24px'
                    }}
                >
                    <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '12px' }}>
                        {poll.question}
                    </h1>
                    <p style={{ color: '#666', marginBottom: '20px' }}>
                        <ClockCircleOutlined style={{ marginRight: '6px' }} />
                        Created on {formatDate(poll.createdAt)}
                    </p>

                    <Row gutter={16} style={{ marginBottom: '20px' }}>
                        <Col span={12}>
                            <Card style={{ background: '#f0f5ff', border: 'none' }}>
                                <Statistic
                                    title="Total Votes"
                                    value={totalVotes}
                                    prefix={<UserOutlined />}
                                    valueStyle={{ color: '#667eea' }}
                                />
                            </Card>
                        </Col>
                        <Col span={12}>
                            <Card style={{ background: '#f6ffed', border: 'none' }}>
                                <Statistic
                                    title="Options"
                                    value={poll.options.length}
                                    prefix={<TrophyOutlined />}
                                    valueStyle={{ color: '#52c41a' }}
                                />
                            </Card>
                        </Col>
                    </Row>
                </Card>

                <Card
                    title={<span style={{ fontSize: '20px', fontWeight: '600' }}>Results</span>}
                    style={{
                        borderRadius: '16px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                        marginBottom: '24px'
                    }}
                >
                    {poll.options.map((option, index) => {
                        const percentage = totalVotes > 0 ? ((option.voteCount / totalVotes) * 100).toFixed(1) : 0;
                        const isWinner = option.voteCount === maxVotes && option.voteCount > 0;

                        return (
                            <div
                                key={option.id}
                                style={{
                                    marginBottom: index < poll.options.length - 1 ? '24px' : 0,
                                    padding: '16px',
                                    background: isWinner ? '#f6ffed' : '#fafafa',
                                    borderRadius: '8px',
                                    border: isWinner ? '2px solid #52c41a' : '1px solid #f0f0f0'
                                }}
                            >
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    marginBottom: '12px',
                                    alignItems: 'center'
                                }}>
                                    <span style={{
                                        fontSize: '16px',
                                        fontWeight: isWinner ? '600' : '500',
                                        color: '#1a1a1a'
                                    }}>
                                        {option.optionText}
                                        {isWinner && totalVotes > 0 && (
                                            <TrophyOutlined style={{ marginLeft: '8px', color: '#52c41a' }} />
                                        )}
                                    </span>
                                    <span style={{
                                        fontSize: '18px',
                                        fontWeight: 'bold',
                                        color: getProgressColor(option.voteCount)
                                    }}>
                                        {option.voteCount} {option.voteCount === 1 ? 'vote' : 'votes'}
                                    </span>
                                </div>
                                <Progress
                                    percent={parseFloat(percentage)}
                                    strokeColor={getProgressColor(option.voteCount)}
                                    trailColor="#e0e0e0"
                                    strokeWidth={12}
                                    format={(percent) => `${percent}%`}
                                />
                            </div>
                        );
                    })}
                </Card>

                <Button
                    size="large"
                    block
                    onClick={() => navigate('/polls')}
                    style={{
                        borderRadius: '8px',
                        height: '45px'
                    }}
                >
                    Back to All Polls
                </Button>
            </div>
        </div>
    );
};

export default PollResults;
