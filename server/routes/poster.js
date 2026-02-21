const express = require('express');
const router = express.Router();
const { generatePoster, regeneratePoster } = require('../services/nanobananaService');

// POST /api/poster/generate - 7장 포스터 전체 생성
router.post('/generate', async (req, res) => {
    try {
        const { cards, brand } = req.body;

        if (!cards || !Array.isArray(cards) || cards.length !== 7) {
            return res.status(400).json({ error: '7개 카드 데이터가 필요합니다.' });
        }

        const results = [];
        for (const card of cards) {
            const result = await generatePoster(card, brand || {});
            results.push({ cardNumber: card.cardNumber, ...result });
        }

        res.json({ success: true, data: results });
    } catch (error) {
        console.error('포스터 생성 오류:', error);
        res.status(500).json({ error: error.message });
    }
});

// POST /api/poster/:cardNum/regenerate - 특정 카드 재생성
router.post('/:cardNum/regenerate', async (req, res) => {
    try {
        const cardNum = parseInt(req.params.cardNum);
        const { card, brand } = req.body;

        const result = await regeneratePoster(cardNum, card, brand || {});
        res.json({ success: true, data: result });
    } catch (error) {
        console.error('포스터 재생성 오류:', error);
        res.status(500).json({ error: error.message });
    }
});

// POST /api/poster/:cardNum/edit - 자연어 수정 요청
router.post('/:cardNum/edit', async (req, res) => {
    try {
        const cardNum = parseInt(req.params.cardNum);
        const { card, brand, editRequest } = req.body;

        if (!editRequest) {
            return res.status(400).json({ error: '수정 요청 내용이 필요합니다.' });
        }

        const result = await regeneratePoster(cardNum, card, brand || {}, editRequest);
        res.json({ success: true, data: result });
    } catch (error) {
        console.error('포스터 수정 오류:', error);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
