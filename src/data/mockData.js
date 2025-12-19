export const dashboardStats = {
    activeTenants: 128,
    totalApiCalls: 254300,
    avgLatency: 320, // ms
};

export const fallbackLogs = [
    { id: 1, time: '10:23', query: '종로구청 주차장 요금이 얼마야?', tenant: '종로구청' },
    { id: 2, time: '10:24', query: '지원금 신청 서류가 뭐야?', tenant: '강남구청' },
    { id: 3, time: '10:25', query: '어린이집 입소 대기 방법 알려줘', tenant: '서초구청' },
    { id: 4, time: '10:28', query: '이번 달 행사 일정 보여줘', tenant: '송파구청' },
    { id: 5, time: '10:30', query: '민원실 전화번호가 몇 번이지?', tenant: '마포구청' },
];

export const usageData = [
    { name: '1월', usage: 4000 },
    { name: '2월', usage: 3000 },
    { name: '3월', usage: 2000 },
    { name: '4월', usage: 2780 },
    { name: '5월', usage: 1890 },
    { name: '6월', usage: 2390 },
    { name: '7월', usage: 3490 },
];

export const initialNodes = [
    { id: '1', position: { x: 250, y: 0 }, data: { label: '주차장' }, type: 'input' },
    { id: '2', position: { x: 100, y: 100 }, data: { label: '공영 주차장' } },
    { id: '3', position: { x: 400, y: 100 }, data: { label: '거주자 우선' } },
    { id: '4', position: { x: 100, y: 200 }, data: { label: '요금 정보' } },
];

export const initialEdges = [
    { id: 'e1-2', source: '1', target: '2', animated: true },
    { id: 'e1-3', source: '1', target: '3', animated: true },
    { id: 'e2-4', source: '2', target: '4' },
];

export const webhooks = [
    { id: 1, name: '예약 시스템 연동', event: 'RESERVATION', url: 'https://api.booking.com/v1/hook', status: 'Active' },
    { id: 2, name: '슬랙 알림', event: 'ERROR_LOG', url: 'https://hooks.slack.com/services/xxx', status: 'Inactive' },
];

export const domainList = [
    { id: 1, name: '종로구청', code: 'JONGNO', type: 'Public', createdAt: '2024-01-10', updatedAt: '2024-12-01' },
    { id: 2, name: '강남구청', code: 'GANGNAM', type: 'Public', createdAt: '2024-02-15', updatedAt: '2024-11-20' },
    { id: 3, name: '테크스타트업 A', code: 'TECH_A', type: 'Enterprise', createdAt: '2024-03-05', updatedAt: '2024-12-10' },
    { id: 4, name: '쇼핑몰 B', code: 'SHOP_B', type: 'Ecommerce', createdAt: '2024-05-20', updatedAt: '2024-10-05' },
    { id: 5, name: '병원 C', code: 'HOSP_C', type: 'Healthcare', createdAt: '2024-06-11', updatedAt: '2024-09-30' },
];
