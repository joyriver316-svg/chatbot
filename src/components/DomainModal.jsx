import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import './DomainModal.css';

const DomainModal = ({ isOpen, onClose, onSave, initialData }) => {
    const [formData, setFormData] = useState({
        name: '',
        code: '',
        type: 'Enterprise'
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name,
                code: initialData.code,
                type: initialData.type
            });
        } else {
            setFormData({
                name: '',
                code: '',
                type: 'Enterprise'
            });
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal-container glass-panel">
                <div className="modal-header">
                    <h3>{initialData ? '도메인 수정' : '새 도메인 추가'}</h3>
                    <button onClick={onClose} className="btn-close"><X size={20} /></button>
                </div>

                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-group">
                        <label>도메인 이름</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="예: 강남구청"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>도메인 코드</label>
                        <input
                            type="text"
                            name="code"
                            value={formData.code}
                            onChange={handleChange}
                            placeholder="예: GANGNAM"
                            required
                        />
                        <span className="helper-text">시스템 식별자로 사용됩니다. (영문 대문자 권장)</span>
                    </div>

                    <div className="form-group">
                        <label>서비스 타입</label>
                        <select name="type" value={formData.type} onChange={handleChange}>
                            <option value="Public">Public (공공)</option>
                            <option value="Enterprise">Enterprise (기업)</option>
                            <option value="Ecommerce">Ecommerce (커머스)</option>
                            <option value="Healthcare">Healthcare (의료)</option>
                        </select>
                    </div>

                    <div className="modal-actions">
                        <button type="button" onClick={onClose} className="btn-cancel">취소</button>
                        <button type="submit" className="btn-primary">
                            <Save size={16} style={{ marginRight: '6px' }} />
                            저장하기
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DomainModal;
