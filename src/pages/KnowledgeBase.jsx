import React, { useState, useCallback } from 'react';
import ReactFlow, {
    Controls,
    Background,
    useNodesState,
    useEdgesState,
    addEdge
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Upload, Save, Plus, Settings } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { initialNodes, initialEdges, domainList } from '../data/mockData';
import './KnowledgeBase.css';

const KnowledgeBase = () => {
    const { domainId } = useParams();
    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
    const [selectedNode, setSelectedNode] = useState(null);

    const currentDomain = domainList.find(d => d.id === parseInt(domainId));

    const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

    const onNodeClick = (event, node) => {
        setSelectedNode(node);
    };

    const handleFileUpload = () => {
        alert(`[${currentDomain ? currentDomain.name : 'Unknown'}] 엑셀/PDF 파일 업로드 시뮬레이션: LLM이 노드와 속성을 자동 추출합니다.`);
        // Mock adding a new node from upload
        const newNode = {
            id: `new-${nodes.length + 1}`,
            position: { x: Math.random() * 400, y: Math.random() * 400 },
            data: { label: '추출된 개념' },
        };
        setNodes((nds) => nds.concat(newNode));
    };

    const updateNodeLabel = (evt) => {
        if (!selectedNode) return;
        const newLabel = evt.target.value;
        setNodes((nds) =>
            nds.map((node) => {
                if (node.id === selectedNode.id) {
                    node.data = { ...node.data, label: newLabel };
                }
                return node;
            })
        );
        setSelectedNode((prev) => ({ ...prev, data: { ...prev.data, label: newLabel } }));
    };

    return (
        <div className="page-container kb-page">
            <header className="page-header kb-header">
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {currentDomain && <span className="domain-badge">{currentDomain.name}</span>}
                        <h1 className="title-glow">지식 관리 (Ontology Graph)</h1>
                    </div>
                    <p className="page-subtitle">시나리오를 그래프 형태로 시각화하고 편집합니다.</p>
                </div>
                <div className="header-actions">
                    <button className="btn-primary" onClick={handleFileUpload}>
                        <Upload size={18} style={{ marginRight: '8px' }} />
                        데이터 일괄 업로드
                    </button>
                </div>
            </header>

            <div className="kb-content">
                <div className="graph-container glass-panel">
                    <ReactFlow
                        nodes={nodes}
                        edges={edges}
                        onNodesChange={onNodesChange}
                        onEdgesChange={onEdgesChange}
                        onConnect={onConnect}
                        onNodeClick={onNodeClick}
                        fitView
                    >
                        <Background color="#aaa" gap={16} />
                        <Controls />
                    </ReactFlow>
                </div>

                {selectedNode && (
                    <div className="node-sidebar glass-panel">
                        <div className="sidebar-header">
                            <h3>노드 속성 편집</h3>
                            <button onClick={() => setSelectedNode(null)}>✕</button>
                        </div>
                        <div className="sidebar-content">
                            <div className="form-group">
                                <label>ID</label>
                                <input type="text" value={selectedNode.id} disabled />
                            </div>
                            <div className="form-group">
                                <label>Label</label>
                                <input
                                    type="text"
                                    value={selectedNode.data.label}
                                    onChange={updateNodeLabel}
                                />
                            </div>
                            <div className="form-group">
                                <label>Type</label>
                                <select>
                                    <option>Concept</option>
                                    <option>Action</option>
                                    <option>Resource</option>
                                </select>
                            </div>

                            <div className="action-settings">
                                <h4>액션 설정</h4>
                                <label className="checkbox-label">
                                    <input type="checkbox" /> 이벤트 트리거 활성화
                                </label>
                            </div>

                            <button className="btn-save">
                                <Save size={16} /> 저장
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default KnowledgeBase;
