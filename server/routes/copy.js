const express = require('express');
const router = express.Router();
const { generateCopy, regenerateCard } = require('../services/geminiService');

// POST /api/copy/generate - 전체 7유형 × 3안 카피 생성
router.post('/generate', async (req, res) => {
    try {
        const { curriculum, options } = req.body;

        if (!curriculum || !curriculum.title) {
            return res.status(400).json({ error: '교육 정보(curriculum)가 필요합니다.' });
        }

        const result = await generateCopy(curriculum, options || {});
        res.json({ success: true, data: result });
    } catch (error) {
        console.error('카피 생성 오류:', error);
        res.status(500).json({ error: error.message });
    }
});

// POST /api/copy/regenerate - 특정 카드 카피 재생성
router.post('/regenerate', async (req, res) => {
    try {
        const { cardNumber, curriculum, options } = req.body;

        if (!cardNumber || !curriculum) {
            return res.status(400).json({ error: 'cardNumber와 curriculum이 필요합니다.' });
        }

        const result = await regenerateCard(cardNumber, curriculum, options || {});
        res.json({ success: true, data: result });
    } catch (error) {
        console.error('카피 재생성 오류:', error);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
