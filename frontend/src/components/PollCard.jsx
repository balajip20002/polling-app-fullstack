import { Card, Tag } from 'antd';
import { ClockCircleOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const PollCard = ({ poll }) => {
    const navigate = useNavigate();

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    return (
        <Card
            hoverable
            onClick={() => navigate(`/polls/${poll.id}`)}
            style={{
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
            }}
            bodyStyle={{ padding: '24px' }}
        >
            <div style={{ marginBottom: '12px' }}>
                <h3 style={{
                    margin: 0,
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#1a1a1a',
                    marginBottom: '8px'
                }}>
                    {poll.question}
                </h3>
                {poll.hasVoted && (
                    <Tag color="success" icon={<CheckCircleOutlined />}>
                        You voted
                    </Tag>
                )}
            </div>

            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                color: '#666',
                fontSize: '14px'
            }}>
                <span>
                    <ClockCircleOutlined style={{ marginRight: '6px' }} />
                    {formatDate(poll.createdAt)}
                </span>
                <span style={{
                    background: '#f0f0f0',
                    padding: '4px 12px',
                    borderRadius: '12px',
                    fontWeight: '500'
                }}>
                    {poll.options?.length || 0} options
                </span>
            </div>
        </Card>
    );
};

export default PollCard;
