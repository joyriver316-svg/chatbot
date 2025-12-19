import React, { useState } from 'react';
import { Plus, Trash2, Edit, Globe, Code, CheckCircle, XCircle } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { webhooks, domainList } from '../data/mockData';
import './EventSettings.css';

const EventSettings = () => {
    const { domainId } = useParams();
    const currentDomain = domainList.find(d => d.id === parseInt(domainId));
    const [hooks, setHooks] = useState(webhooks);

    const toggleStatus = (id) => {
        setHooks(hooks.map(h => {
            if (h.id === id) {
                return { ...h, status: h.status === 'Active' ? 'Inactive' : 'Active' };
            }
            return h;
        }));
    };

    return (
        <div className="page-container settings-page">
            <header className="page-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {currentDomain && <span className="domain-badge">{currentDomain.name}</span>}
                    <h1 className="title-glow">이벤트 및 API 연동 설정</h1>
                </div>
                <p className="page-subtitle">챗봇의 의도(Intents)에 따라 실행될 외부 시스템(Webhook)을 관리합니다.</p>
            </header>

            <div className="settings-content">
                <div className="card glass-panel webhook-list-section">
                    <div className="section-header">
                        <h3>등록된 Webhook 리스트</h3>
                        <button className="btn-primary small"><Plus size={16} /> 새로 만들기</button>
                    </div>

                    <div className="webhook-table-container">
                        <table className="webhook-table">
                            <thead>
                                <tr>
                                    <th>이름</th>
                                    <th>트리거 이벤트</th>
                                    <th>Target URL</th>
                                    <th>상태</th>
                                    <th>관리</th>
                                </tr>
                            </thead>
                            <tbody>
                                {hooks.map(hook => (
                                    <tr key={hook.id}>
                                        <td><div className="cell-name">{hook.name}</div></td>
                                        <td><div className="badge event">{hook.event}</div></td>
                                        <td className="url-cell">{hook.url}</td>
                                        <td>
                                            <button
                                                className={`status-badge ${hook.status.toLowerCase()}`}
                                                onClick={() => toggleStatus(hook.id)}
                                            >
                                                {hook.status === 'Active' ? <CheckCircle size={14} /> : <XCircle size={14} />}
                                                {hook.status}
                                            </button>
                                        </td>
                                        <td>
                                            <div className="actions">
                                                <button className="icon-btn"><Edit size={16} /></button>
                                                <button className="icon-btn delete"><Trash2 size={16} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="config-grid">
                    <div className="card glass-panel">
                        <div className="panel-header">
                            <h3><Globe size={18} /> 매개변수 매핑 (Parameter Mapping)</h3>
                        </div>
                        <div className="panel-body">
                            <div className="info-box">
                                선택된 Webhook "예약 시스템 연동"에 전달할 변수를 설정합니다.
                            </div>
                            <div className="mapping-row">
                                <div className="mapping-input">
                                    <label>User Query Entity</label>
                                    <div className="fake-select">@sys.date</div>
                                </div>
                                <div className="arrow">→</div>
                                <div className="mapping-input">
                                    <label>API Parameter</label>
                                    <input type="text" value="booking_date" readOnly />
                                </div>
                            </div>
                            <div className="mapping-row">
                                <div className="mapping-input">
                                    <div className="fake-select">@sys.number</div>
                                </div>
                                <div className="arrow">→</div>
                                <div className="mapping-input">
                                    <input type="text" value="guest_count" readOnly />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card glass-panel">
                        <div className="panel-header">
                            <h3><Code size={18} /> 응답 핸들러 (Response Handler)</h3>
                        </div>
                        <div className="panel-body">
                            <div className="json-editor">
                                <pre>{`{
  "success": {
    "message": "예약이 \${booking_date}에 완료되었습니다."
  },
  "error": {
    "message": "죄송합니다. 예약 시스템에 문제가 발생했습니다."
  }
}`}</pre>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventSettings;
