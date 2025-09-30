// KIPRIS API 프록시 서버
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const app = express();
const PORT = 3000;

// CORS 설정
app.use(cors());
app.use(express.json());

// KIPRIS API 프록시 엔드포인트
app.get('/api/kipris/:service', async (req, res) => {
    try {
        const { service } = req.params;
        const { accessKey, ...otherParams } = req.query;
        
        if (!accessKey) {
            return res.status(400).json({ error: 'API 키가 필요합니다.' });
        }

        // KIPRIS API URL 구성
        const kiprisUrl = `https://plus.kipris.or.kr/openapi/rest/${service}`;
        const url = new URL(kiprisUrl);
        
        // 모든 쿼리 파라미터 추가
        Object.keys(req.query).forEach(key => {
            url.searchParams.append(key, req.query[key]);
        });

        console.log('KIPRIS API 요청:', url.toString().replace(accessKey, 'API_KEY_HIDDEN'));

        // KIPRIS API 호출
        const response = await fetch(url.toString(), {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('KIPRIS API 오류:', response.status, errorText);
            return res.status(response.status).json({ 
                error: `KIPRIS API 오류: ${response.status}`,
                details: errorText 
            });
        }

        const data = await response.json();
        console.log('KIPRIS API 응답 성공');
        
        res.json(data);
    } catch (error) {
        console.error('프록시 서버 오류:', error);
        res.status(500).json({ 
            error: '서버 오류가 발생했습니다.',
            details: error.message 
        });
    }
});

// 헬스 체크 엔드포인트
app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'KIPRIS API 프록시 서버가 실행 중입니다.' });
});

app.listen(PORT, () => {
    console.log(`KIPRIS API 프록시 서버가 포트 ${PORT}에서 실행 중입니다.`);
    console.log(`헬스 체크: http://localhost:${PORT}/health`);
});
