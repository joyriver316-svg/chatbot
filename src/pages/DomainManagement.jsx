import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Edit2, Trash2, Building2, ExternalLink } from 'lucide-react';
import { domainList } from '../data/mockData';
import DomainModal from '../components/DomainModal';
import './DomainManagement.css';

const DomainManagement = () => {
    const [domains, setDomains] = useState(domainList);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingDomain, setEditingDomain] = useState(null);

    const navigate = useNavigate();

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleStartBuilder = (domainId) => {
        navigate(`/builder/${domainId}`);
    };

    const handleOpenAddModal = () => {
        setEditingDomain(null);
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (domain) => {
        setEditingDomain(domain);
        setIsModalOpen(true);
    };

    const handleSaveDomain = (formData) => {
        if (editingDomain) {
            // Edit existing
            setDomains(domains.map(d =>
                d.id === editingDomain.id
                    ? { ...d, ...formData, updatedAt: new Date().toISOString().split('T')[0] }
                    : d
            ));
        } else {
            // Add new
            const newDomain = {
                id: domains.length > 0 ? Math.max(...domains.map(d => d.id)) + 1 : 1,
                ...formData,
                createdAt: new Date().toISOString().split('T')[0],
                updatedAt: new Date().toISOString().split('T')[0]
            };
            setDomains([...domains, newDomain]);
        }
    };

    const handleDeleteDomain = (id) => {
        if (window.confirm("정말로 이 도메인을 삭제하시겠습니까?")) {
            setDomains(domains.filter(d => d.id !== id));
        }
    };

    const filteredDomains = domains.filter(domain =>
        domain.name.includes(searchTerm) ||
        domain.code.includes(searchTerm)
    );

    return (
        <div className="page-container domain-page">
            <header className="page-header">
                <h1 className="title-glow">도메인 관리</h1>
                <p className="page-subtitle">챗봇 서비스를 이용하는 개별 기업(도메인)을 등록하고 관리합니다.</p>
            </header>

            <div className="domain-content">
                <div className="card glass-panel">
                    <div className="list-header">
                        <div className="search-bar">
                            <Search size={18} className="search-icon" />
                            <input
                                type="text"
                                placeholder="도메인 이름 또는 코드 검색"
                                value={searchTerm}
                                onChange={handleSearch}
                            />
                        </div>
                        <button className="btn-primary" onClick={handleOpenAddModal}>
                            <Plus size={18} /> 도메인 추가
                        </button>
                    </div>

                    <div className="table-responsive">
                        <table className="domain-table">
                            <thead>
                                <tr>
                                    <th width="80">ID</th>
                                    <th>도메인 이름</th>
                                    <th>코드</th>
                                    <th>서비스 타입</th>
                                    <th>생성일</th>
                                    <th>수정일</th>
                                    <th width="180">관리</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredDomains.map((domain) => (
                                    <tr key={domain.id}>
                                        <td className="id-cell">#{domain.id}</td>
                                        <td>
                                            <div className="domain-name-cell">
                                                <div className="domain-icon">
                                                    <Building2 size={16} />
                                                </div>
                                                {domain.name}
                                            </div>
                                        </td>
                                        <td><span className="code-badge">{domain.code}</span></td>
                                        <td><span className={`type-badge ${domain.type.toLowerCase()}`}>{domain.type}</span></td>
                                        <td className="date-cell">{domain.createdAt}</td>
                                        <td className="date-cell">{domain.updatedAt}</td>
                                        <td>
                                            <div className="actions-cell">
                                                <button
                                                    className="action-btn edit"
                                                    title="수정"
                                                    onClick={() => handleOpenEditModal(domain)}
                                                >
                                                    <Edit2 size={16} />
                                                </button>
                                                <button
                                                    className="action-btn delete"
                                                    title="삭제"
                                                    onClick={() => handleDeleteDomain(domain.id)}
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                                <div className="divider-vertical"></div>
                                                <button
                                                    className="btn-builder-start"
                                                    onClick={() => handleStartBuilder(domain.id)}
                                                >
                                                    <span>빌더 시작하기</span>
                                                    <ExternalLink size={14} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filteredDomains.length === 0 && (
                                    <tr>
                                        <td colSpan="7" className="empty-state">
                                            검색 결과가 없습니다.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <DomainModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveDomain}
                initialData={editingDomain}
            />
        </div>
    );
};

export default DomainManagement;
