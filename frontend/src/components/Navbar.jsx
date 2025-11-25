import { Menu, Button, Layout } from 'antd';
import { HomeOutlined, PlusOutlined, LogoutOutlined, LoginOutlined, UserAddOutlined, InfoCircleOutlined, MailOutlined } from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { authService } from '../services/auth';

const { Header } = Layout;

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const isAuthenticated = authService.isAuthenticated();
    const user = authService.getCurrentUser();

    const handleLogout = () => {
        authService.logout();
        navigate('/login');
    };

    const menuItems = isAuthenticated
        ? [
            {
                key: '/polls',
                icon: <HomeOutlined />,
                label: 'Polls',
                onClick: () => navigate('/polls')
            },
            {
                key: '/polls/create',
                icon: <PlusOutlined />,
                label: 'Create Poll',
                onClick: () => navigate('/polls/create')
            },
            {
                key: '/about',
                icon: <InfoCircleOutlined />,
                label: 'About Us',
                onClick: () => navigate('/about')
            },
            {
                key: '/contact',
                icon: <MailOutlined />,
                label: 'Contact Us',
                onClick: () => navigate('/contact')
            }
        ]
        : [
            {
                key: '/about',
                icon: <InfoCircleOutlined />,
                label: 'About Us',
                onClick: () => navigate('/about')
            },
            {
                key: '/contact',
                icon: <MailOutlined />,
                label: 'Contact Us',
                onClick: () => navigate('/contact')
            }
        ];

    return (
        <Header style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '0 50px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <h2 style={{ color: 'white', margin: 0, fontSize: '24px', fontWeight: 'bold', cursor: 'pointer' }}
                    onClick={() => navigate(isAuthenticated ? '/polls' : '/login')}>
                    📊 Polling App
                </h2>
                <Menu
                    theme="dark"
                    mode="horizontal"
                    selectedKeys={[location.pathname]}
                    items={menuItems}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        minWidth: '400px'
                    }}
                />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                {isAuthenticated ? (
                    <>
                        <span style={{ color: 'white', fontWeight: '500' }}>
                            Welcome, {user?.username}
                        </span>
                        <Button
                            type="primary"
                            danger
                            icon={<LogoutOutlined />}
                            onClick={handleLogout}
                        >
                            Logout
                        </Button>
                    </>
                ) : (
                    <>
                        <Button
                            type="default"
                            icon={<LoginOutlined />}
                            onClick={() => navigate('/login')}
                            style={{ background: 'white' }}
                        >
                            Login
                        </Button>
                        <Button
                            type="primary"
                            icon={<UserAddOutlined />}
                            onClick={() => navigate('/signup')}
                        >
                            Sign Up
                        </Button>
                    </>
                )}
            </div>
        </Header>
    );
};

export default Navbar;
