import { Card, Typography, Space } from 'antd';
import { TeamOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

const AboutUs = () => {
  const teamMembers = [
    'Balaji P',
    'Aditya',
    'Diksha',
    'Anurag',
    'Shubhra'
  ];

  return (
    <div style={{
      minHeight: 'calc(100vh - 64px)',
      padding: '40px 20px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <Card
        style={{
          width: '100%',
          maxWidth: '600px',
          borderRadius: '16px',
          boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
          textAlign: 'center'
        }}
      >
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <TeamOutlined style={{ fontSize: '64px', color: '#667eea' }} />
          
          <Title level={2} style={{ marginBottom: 0 }}>
            About Us
          </Title>
          
          <Paragraph style={{ fontSize: '16px', color: '#666', marginBottom: '24px' }}>
            This project is developed by:
          </Paragraph>
          
          <Card
            style={{
              background: '#f5f5f5',
              border: 'none',
              borderRadius: '12px'
            }}
          >
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  style={{
                    padding: '12px',
                    background: 'white',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: '500',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                  }}
                >
                  {member}
                </div>
              ))}
            </Space>
          </Card>
          
          <div style={{
            marginTop: '24px',
            padding: '20px',
            background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
            borderRadius: '12px'
          }}>
            <Text strong style={{ fontSize: '18px', color: '#667eea' }}>
              We are students of CDAC Bangalore
            </Text>
          </div>
        </Space>
      </Card>
    </div>
  );
};

export default AboutUs;
