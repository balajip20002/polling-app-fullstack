import { useState, useEffect } from 'react';
import { Card, Radio, Button, message, Spin, Tag } from 'antd';
import { CheckCircleOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';
import { pollService } from '../services/auth';

const PollDetails = () => {
    const [poll, setPoll] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedOption, setSelectedOption] = useState(null);
    const [voting, setVoting] = useState(false);
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        fetchPoll();
    }, [id]);

    const fetchPoll = async () => {
        try {
            const data = await pollService.getPollById(id);
            setPoll(data);
        } catch (error) {
            message.error('Failed to load poll');
            navigate('/polls');
        } finally {
            setLoading(false);
        }
    };

    const handleVote = async () => {
        if (!selectedOption) {
            message.warning('Please select an option');
            return;
        }

        setVoting(true);
        try {
            await pollService.vote(id, selectedOption);
            message.success('Vote submitted successfully!');
            navigate(`/polls/${id}/results`);
        } catch (error) {
            message.error(error.response?.data?.message || 'Failed to submit vote');
        } finally {
            setVoting(false);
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

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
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
                <div style={{ marginBottom: '20px' }}>
                    <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '12px' }}>
                        {poll.question}
                    </h1>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center', color: '#666' }}>
                        <span>
                            <ClockCircleOutlined style={{ marginRight: '6px' }} />
                            {formatDate(poll.createdAt)}
                        </span>
                        {poll.hasVoted && (
                            <Tag color="success" icon={<CheckCircleOutlined />}>
                                You have already voted
                            </Tag>
                        )}
                    </div>
                </div>

                {poll.hasVoted ? (
                    <div>
                        <p style={{ fontSize: '16px', color: '#666', marginBottom: '20px' }}>
                            You have already voted on this poll. View the results below.
                        </p>
                        <Button
                            type="primary"
                            size="large"
                            block
                            onClick={() => navigate(`/polls/${id}/results`)}
                            style={{
                                borderRadius: '8px',
                                height: '45px',
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                border: 'none'
                            }}
                        >
                            View Results
                        </Button>
                    </div>
                ) : (
                    <>
                        <div style={{ marginBottom: '30px' }}>
                            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>
                                Select your choice:
                            </h3>
                            <Radio.Group
                                onChange={(e) => setSelectedOption(e.target.value)}
                                value={selectedOption}
                                style={{ width: '100%' }}
                            >
                                {poll.options.map((option) => (
                                    <Card
                                        key={option.id}
                                        hoverable
                                        style={{
                                            marginBottom: '12px',
                                            borderRadius: '8px',
                                            border: selectedOption === option.id ? '2px solid #667eea' : '1px solid #d9d9d9',
                                            cursor: 'pointer'
                                        }}
                                        onClick={() => setSelectedOption(option.id)}
                                    >
                                        <Radio value={option.id} style={{ fontSize: '16px' }}>
                                            {option.optionText}
                                        </Radio>
                                    </Card>
                                ))}
                            </Radio.Group>
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <Button
                                size="large"
                                onClick={() => navigate('/polls')}
                                style={{ borderRadius: '8px', flex: 1 }}
                            >
                                Back to Polls
                            </Button>
                            <Button
                                type="primary"
                                size="large"
                                onClick={handleVote}
                                loading={voting}
                                disabled={!selectedOption}
                                style={{
                                    borderRadius: '8px',
                                    flex: 2,
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    border: 'none'
                                }}
                            >
                                Submit Vote
                            </Button>
                        </div>
                    </>
                )}
            </Card>
        </div>
    );
};

export default PollDetails;
