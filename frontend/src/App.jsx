import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import BookParcelPage from './pages/BookParcelPage';
import MyParcelsPage from './pages/MyParcelsPage';

// Separate chunk: only downloaded when /agent is opened
const AgentPanel = lazy(() => import('./pages/AgentPanel'));

export default function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/book" element={<ProtectedRoute><BookParcelPage /></ProtectedRoute>} />
        <Route path="/my-parcels" element={<ProtectedRoute><MyParcelsPage /></ProtectedRoute>} />
        <Route
          path="/agent"
          element={
            <ProtectedRoute role={['agent', 'admin']}>
              <Suspense fallback={<main className="page-shell"><p>Loading agent tools…</p></main>}>
                <AgentPanel />
              </Suspense>
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}
