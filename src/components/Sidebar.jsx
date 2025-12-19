import React from 'react';
import { NavLink, useLocation, useParams, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Network, MessageSquareCode, Settings, Layers, Building2, ArrowLeft } from 'lucide-react';
import { domainList } from '../data/mockData';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();
  const { domainId } = useParams();
  const navigate = useNavigate();

  const isBuilderMode = location.pathname.includes('/builder/');

  // Find current domain name if in builder mode
  const currentDomain = isBuilderMode
    ? domainList.find(d => d.id === parseInt(domainId))
    : null;

  const globalNavItems = [
    { path: '/', label: '대시보드', icon: LayoutDashboard },
    { path: '/domains', label: '도메인 관리', icon: Building2 },
  ];

  const builderNavItems = [
    { path: `/builder/${domainId}/knowledge`, label: '지식 관리', icon: Network },
    { path: `/builder/${domainId}/playground`, label: '프롬프트 놀이터', icon: MessageSquareCode },
    { path: `/builder/${domainId}/settings`, label: '설정 및 연동', icon: Settings },
  ];

  const displayedNavItems = isBuilderMode ? builderNavItems : globalNavItems;

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <Layers className="logo-icon" size={28} />
        <h1 className="logo-text">KnowLearn</h1>
      </div>

      {isBuilderMode && (
        <div className="builder-context">
          <button className="btn-back" onClick={() => navigate('/domains')}>
            <ArrowLeft size={16} /> 전체 도메인
          </button>
          <div className="current-domain">
            <Building2 size={16} />
            <span>{currentDomain?.name || 'Unknown Domain'}</span>
          </div>
        </div>
      )}

      <nav className="sidebar-nav">
        {displayedNavItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="avatar">AD</div>
          <div className="user-details">
            <span className="username">Admin</span>
            <span className="role">Super User</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
