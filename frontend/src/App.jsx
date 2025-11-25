import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from 'antd';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import PollList from './pages/PollList';
import CreatePoll from './pages/CreatePoll';
import PollDetails from './pages/PollDetails';
import PollResults from './pages/PollResults';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';

const { Content } = Layout;

function App() {
    return (
        <Router>
            <Layout style={{ minHeight: '100vh' }}>
                <Navbar />
                <Content>
                    <Routes>
                        <Route path="/" element={<Navigate to="/polls" replace />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route path="/about" element={<AboutUs />} />
                        <Route path="/contact" element={<ContactUs />} />
                        <Route
                            path="/polls"
                            element={
                                <ProtectedRoute>
                                    <PollList />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/polls/create"
                            element={
                                <ProtectedRoute>
                                    <CreatePoll />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/polls/:id"
                            element={
                                <ProtectedRoute>
                                    <PollDetails />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/polls/:id/results"
                            element={
                                <ProtectedRoute>
                                    <PollResults />
                                </ProtectedRoute>
                            }
                        />
                    </Routes>
                </Content>
            </Layout>
        </Router>
    );
}

export default App;
