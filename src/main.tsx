import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
import Home from './views/Home';
import News from './views/News';
import Podcasts from './views/Podcasts';
import Events from './views/Events';
import Jobs from './views/Jobs';
import Companies from './views/Companies';
import Hotbeds from './views/Hotbeds';
import Login from './views/Login';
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
