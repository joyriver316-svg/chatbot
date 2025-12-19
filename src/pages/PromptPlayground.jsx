import React, { useState } from 'react';
import { Send, Play, RotateCcw, Bug, Code } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { domainList } from '../data/mockData';
import './PromptPlayground.css';

const PromptPlayground = () => {
    const { domainId } = useParams();
    const currentDomain = domainList.find(d => d.id === parseInt(domainId));

    const [messages, setMessages] = useState([
        { role: 'assistant', text: '안녕하세요! 무엇을 도와드릴까요?' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [traceData, setTraceData] = useState(null);

    const handleSendMessage = () => {
        if (!inputValue.trim()) return;

        const userMsg = { role: 'user', text: inputValue };
        setMessages([...messages, userMsg]);
        setInputValue('');

        // Simulate AI response with trace
        setTimeout(() => {
            const aiResponse = {
                role: 'assistant',
                text: '죄송합니다만, 해당 정보는 현재 확인되지 않습니다.\n혹시 다른 질문이 있으신가요?'
            };
            setMessages(prev => [...prev, aiResponse]);

            setTraceData({
                intent: 'UNKNOWN_INTENT',
                confidence: 0.45,
                nodesTraversed: ['Root', 'Service_Query', 'Fallback'],
                retrievedDocs: [],
                latency: 450
            });
        }, 1000);
    };

    return (
        <div className="page-container playground-page">
            <div className="playground-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {currentDomain && <span className="domain-badge">{currentDomain.name}</span>}
                    <h1 className="title-glow">하이브리드 프롬프트 놀이터</h1>
                </div>
                <div className="prompt-controls">
                    <div className="control-group">
                        <label>System Prompt</label>
                        <textarea
                            className="system-prompt-input glass-panel"
                            defaultValue="당신은 친절한 민원 상담 챗봇입니다. 답변은 3문장 이내로 제한하며, 항상 존댓말을 사용하세요."
                        />
                    </div>
                    <div className="control-actions">
                        <button className="btn-secondary"><RotateCcw size={16} /> 초기화</button>
                        <button className="btn-primary"><Play size={16} /> 변경 적용</button>
                    </div>
                </div>
            </div>

            <div className="playground-content">
                <div className="chat-panel glass-panel">
                    <div className="panel-header">
                        <h3><Code size={18} /> 실시간 채팅 테스트</h3>
                    </div>
                    <div className="chat-messages">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`message ${msg.role}`}>
                                <div className="message-bubble">{msg.text}</div>
                            </div>
                        ))}
                    </div>
                    <div className="chat-input-area">
                        <input
                            type="text"
                            placeholder="질문을 입력하세요..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        />
                        <button className="btn-send" onClick={handleSendMessage}>
                            <Send size={18} />
                        </button>
                    </div>
                </div>

                <div className="trace-panel glass-panel">
                    <div className="panel-header">
                        <h3><Bug size={18} /> Trace Inspector</h3>
                    </div>
                    <div className="trace-content">
                        {traceData ? (
                            <div className="trace-details">
                                <div className="trace-item">
                                    <span className="trace-label">Detected Intent</span>
                                    <span className="trace-value error">{traceData.intent}</span>
                                </div>
                                <div className="trace-item">
                                    <span className="trace-label">Confidence</span>
                                    <div className="confidence-bar">
                                        <div className="fill" style={{ width: `${traceData.confidence * 100}%` }}></div>
                                    </div>
                                    <span>{traceData.confidence}</span>
                                </div>
                                <div className="trace-section">
                                    <h4>Traversed Graph Nodes</h4>
                                    <div className="node-path">
                                        {traceData.nodesTraversed.map((node, i) => (
                                            <span key={i} className="path-node">{node}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="trace-section">
                                    <h4>Latency</h4>
                                    <span className="latency-badge">{traceData.latency}ms</span>
                                </div>
                            </div>
                        ) : (
                            <div className="empty-trace">
                                <p>대화를 시작하면<br />분석 데이터가 여기에 표시됩니다.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PromptPlayground;
