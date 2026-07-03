import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

// Layout wrappers
import PublicLayout from './components/public/PublicLayout';
import AdminLayout from './components/admin/AdminLayout';

// Public pages
import Home from './pages/public/Home';
import About from './pages/public/About';
import Portfolio from './pages/public/Portfolio';
import ProjectDetail from './pages/public/ProjectDetail';
import Blog from './pages/public/Blog';
import BlogDetail from './pages/public/BlogDetail';
import Services from './pages/public/Services';
import Contact from './pages/public/Contact';

// Admin CMS pages
import Dashboard from './pages/admin/Dashboard';
import ProfileManagement from './pages/admin/ProfileManagement';
import PortfolioManagement from './pages/admin/PortfolioManagement';
import BlogManagement from './pages/admin/BlogManagement';
import WorkPlanner from './pages/admin/WorkPlanner';
import ContentCalendar from './pages/admin/ContentCalendar';
import AIAssistant from './pages/admin/AIAssistant';
import Contacts from './pages/admin/Contacts';
import Settings from './pages/admin/Settings';

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Portfolio Website */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="portfolio/:slug" element={<ProjectDetail />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:slug" element={<BlogDetail />} />
            <Route path="services" element={<Services />} />
            <Route path="contact" element={<Contact />} />
          </Route>

          {/* Admin CMS Workspace */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="profile" element={<ProfileManagement />} />
            <Route path="portfolio" element={<PortfolioManagement />} />
            <Route path="blog" element={<BlogManagement />} />
            <Route path="planner" element={<WorkPlanner />} />
            <Route path="calendar" element={<ContentCalendar />} />
            <Route path="ai-assistant" element={<AIAssistant />} />
            <Route path="contacts" element={<Contacts />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Catch-all Redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
