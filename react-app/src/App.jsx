import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import RouteChangeTracker from './components/RouteChangeTracker'
import ErrorBoundary from './components/ErrorBoundary'
import ProtectedAdminRoute from './components/ProtectedAdminRoute'

// Pages
import Home from './pages/HomeUltimate'
import AdminDashboard from './pages/AdminDashboard'

function App() {
    return (
        <Router>
            <ErrorBoundary>
                <RouteChangeTracker />
                <div className="min-h-screen bg-black text-white">
                    <Routes>
                        {/* Protected Admin Dashboard */}
                        <Route path="/admin" element={
                            <ProtectedAdminRoute>
                                <AdminDashboard />
                            </ProtectedAdminRoute>
                        } />

                        {/* Regular pages with navigation */}
                        <Route path="/*" element={
                            <>
                                <Navigation />
                                <Routes>
                                    <Route path="/" element={<Home />} />
                                </Routes>
                            </>
                        } />
                    </Routes>
                </div>
            </ErrorBoundary>
        </Router>
    )
}

export default App