require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// 미들웨어
app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:5174'], credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API 라우터
app.use('/api/copy', require('./routes/copy'));
app.use('/api/poster', require('./routes/poster'));
app.use('/api/image', require('./routes/image'));

// 헬스 체크
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        gemini: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here',
        nanobanana: !!process.env.NANOBANANA_API_KEY && process.env.NANOBANANA_API_KEY !== 'your_nanobanana_api_key_here'
    });
});

// 404
app.use((req, res) => res.status(404).json({ error: '엔드포인트를 찾을 수 없습니다.' }));

// 에러 핸들러
app.use((err, req, res, next) => {
    console.error('서버 오류:', err);
    res.status(500).json({ error: err.message });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`✅ EduPage Studio 서버 실행 중: http://localhost:${PORT}`);
    console.log(`   Gemini API: ${process.env.GEMINI_API_KEY ? '✅ 설정됨' : '❌ 미설정'}`);
    console.log(`   Nanobanana API: ${process.env.NANOBANANA_API_KEY ? '✅ 설정됨' : '❌ 미설정'}`);
});

module.exports = app;
