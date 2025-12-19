import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';

// Pages
import Landing from './pages/Landing';
import Marketplace from './pages/Marketplace';
import AgentDetail from './pages/AgentDetail';
import CreatorDashboard from './pages/CreatorDashboard';
import BuyerDashboard from './pages/BuyerDashboard';
import AgentExecute from './pages/AgentExecute';
import Login from './pages/Login';
import Register from './pages/Register';

// Layout
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

function App() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <Router>
                    <div className="min-h-screen flex flex-col">
                        <Navbar />
                        <main className="flex-1">
                            <Routes>
                                <Route path="/" element={<Landing />} />
                                <Route path="/marketplace" element={<Marketplace />} />
                                <Route path="/agent/:id" element={<AgentDetail />} />
                                <Route path="/execute/:id" element={<AgentExecute />} />
                                <Route path="/dashboard/creator" element={<CreatorDashboard />} />
                                <Route path="/dashboard/buyer" element={<BuyerDashboard />} />
                                <Route path="/login" element={<Login />} />
                                <Route path="/register" element={<Register />} />
                            </Routes>
                        </main>
                        <Footer />
                    </div>
                </Router>
            </AuthProvider>
        </ThemeProvider>
    );
}

export default App;
