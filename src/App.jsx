import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import KnowledgeBase from './pages/KnowledgeBase';
import PromptPlayground from './pages/PromptPlayground';
import EventSettings from './pages/EventSettings';
import DomainManagement from './pages/DomainManagement';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Global Admin Routes */}
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="domains" element={<DomainManagement />} />
        </Route>

        {/* Builder Routes */}
        <Route path="/builder/:domainId" element={<DashboardLayout />}>
          <Route index element={<Navigate to="knowledge" replace />} />
          <Route path="knowledge" element={<KnowledgeBase />} />
          <Route path="playground" element={<PromptPlayground />} />
          <Route path="settings" element={<EventSettings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
