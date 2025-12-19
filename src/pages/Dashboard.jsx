import React from 'react';
import { dashboardStats, fallbackLogs, usageData } from '../data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Users, Zap, AlertCircle } from 'lucide-react';
import './Dashboard.css';

const StatCard = ({ title, value, unit, icon: Icon, trend }) => (
    <div className="card stat-card glass-panel">
        <div className="stat-header">
            <div className="stat-icon">
                <Icon size={24} />
            </div>
            <span className="stat-trend positive">{trend}</span>
        </div>
        <div className="stat-content">
            <span className="stat-label">{title}</span>
            <h3 className="stat-value">{value}<span className="stat-unit">{unit}</span></h3>
        </div>
    </div>
);

const Dashboard = () => {
    return (
        <div className="page-container dashboard-page">
            <header className="page-header">
                <h1 className="title-glow">운영 현황 대시보드</h1>
                <p className="page-subtitle">플랫폼 전반의 API 사용량 및 테넌트 상태를 실시간으로 모니터링합니다.</p>
            </header>

            <div className="stats-grid">
                <StatCard
                    title="활성 테넌트"
                    value={dashboardStats.activeTenants}
                    unit="개"
                    icon={Users}
                    trend="+12%"
                />
                <StatCard
                    title="총 API 호출량"
                    value={(dashboardStats.totalApiCalls / 1000).toFixed(1)}
                    unit="K"
                    icon={Zap}
                    trend="+5.4%"
                />
                <StatCard
                    title="평균 응답 지연"
                    value={dashboardStats.avgLatency}
                    unit="ms"
                    icon={Activity}
                    trend="-15ms"
                />
            </div>

            <div className="dashboard-content-grid">
                <div className="card chart-section glass-panel">
                    <h3 className="section-title">월간 토큰 사용량 추이</h3>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart data={usageData}>
                                <defs>
                                    <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                <XAxis dataKey="name" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                                    itemStyle={{ color: '#e2e8f0' }}
                                />
                                <Area type="monotone" dataKey="usage" stroke="#38bdf8" fillOpacity={1} fill="url(#colorUsage)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card logs-section glass-panel">
                    <div className="section-header">
                        <h3 className="section-title">실시간 Fallback 로그</h3>
                        <span className="live-indicator">LIVE</span>
                    </div>
                    <div className="logs-list">
                        {fallbackLogs.map((log) => (
                            <div key={log.id} className="log-item">
                                <div className="log-time">{log.time}</div>
                                <div className="log-content">
                                    <div className="log-query">"{log.query}"</div>
                                    <div className="log-tenant">{log.tenant}</div>
                                </div>
                                <AlertCircle size={16} className="log-icon-alert" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
