import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
import Home from './pages/Home';
import News from './pages/News';
import Podcasts from './pages/Podcasts';
import Events from './pages/Events';
import Jobs from './pages/Jobs';
import Companies from './pages/Companies';
import Hotbeds from './pages/Hotbeds';
import Login from './pages/Login';
import AdminDashboard from './admin/components/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import './style.css';
import './admin/index.css';

createRoot(document.getElementById('app')!).render(
    <StrictMode>
        <AuthProvider>
            <Toaster position="top-right" />
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Layout />}>
                        <Route index element={<Home />} />
                        <Route path="news" element={<News />} />
                        <Route path="podcasts" element={<Podcasts />} />
                        <Route path="events" element={<Events />} />
                        <Route path="jobs" element={<Jobs />} />
                        <Route path="companies" element={<Companies />} />
                        <Route path="hotbeds" element={<Hotbeds />} />
                    </Route>
                    <Route path="/login" element={<Login />} />
                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute>
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    </StrictMode>
);
