// Nanobanana API 서비스
// ⚠️ 실제 Nanobanana API 문서에 따라 엔드포인트와 파라미터를 수정하세요

const axios = require('axios');

const NANOBANANA_API_URL = 'https://api.nanobanana.io/v1'; // 실제 URL로 수정 필요

function buildPosterPrompt(card, brand) {
    const cardColors = {
        1: '#384FAD', 2: '#384FAD',
        3: '#5357BA', 4: '#5357BA',
        5: '#9C6BD6', 6: '#9C6BD6',
        7: '#A340F2'
    };
    const bgColor = cardColors[card.cardNumber] || '#384FAD';

    return {
        format: {
            width: 1080,
            height: 1920,
            ratio: '9:16',
            orientation: 'portrait'
        },
        background: {
            type: 'gradient',
            gradient: `linear-gradient(135deg, ${bgColor} 0%, #5357BA 50%, #9C6BD6 100%)`
        },
        text: {
            mainCopy: {
                content: card.mainCopy,
                font: 'Pretendard-Black',
                weight: 'Black',
                size: 64,
                color: '#FFFFFF',
                align: 'center'
            },
            subCopy: {
                content: card.subCopy,
                font: 'NanumSquare',
                weight: 'Bold',
                size: 32,
                color: '#FFFFFF',
                align: 'center'
            },
            bodyCopy: {
                content: card.bodyCopy || '',
                font: 'NanumGothic',
                weight: 'Regular',
                size: 24,
                color: 'rgba(255,255,255,0.9)',
                align: 'center',
                lineHeight: 1.6
            },
            cta: card.cta ? {
                content: card.cta,
                font: 'Pretendard-Bold',
                weight: 'Bold',
                size: 36,
                color: '#84F34C',
                align: 'center',
                background: 'rgba(132,243,76,0.15)',
                padding: '16px 32px',
                borderRadius: 8
            } : undefined
        },
        branding: {
            logo: brand.logoUrl || '/ai-logo.png',
            logoPosition: 'bottom-center',
            logoSize: 80,
            watermark: '정옥선 AI 넘버원',
            watermarkColor: 'rgba(255,255,255,0.6)',
            cardBadge: `${card.cardNumber}/7`,
            badgeColor: '#2EADFA'
        },
        colors: {
            primary: brand.primaryColor || '#384FAD',
            secondary: brand.secondaryColor || '#5357BA',
            accent: brand.accentColor || '#84F34C',
            violet: '#9C6BD6',
            cyan: '#2EADFA'
        },
        quality: {
            language: 'ko',
            noTypos: true,
            proofread: true
        }
    };
}

async function generatePoster(card, brand) {
    const apiKey = process.env.NANOBANANA_API_KEY;

    // Nanobanana API 키가 없으면 플레이스홀더 이미지 반환 (개발용)
    if (!apiKey || apiKey === 'your_nanobanana_api_key_here') {
        return {
            success: true,
            imageUrl: null,
            placeholder: true,
            message: 'Nanobanana API 키가 설정되지 않았습니다. .env 파일에 NANOBANANA_API_KEY를 설정하세요.',
            cardData: card
        };
    }

    try {
        const promptData = buildPosterPrompt(card, brand);

        const response = await axios.post(`${NANOBANANA_API_URL}/generate`, {
            prompt: promptData,
            apiKey
        }, {
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            timeout: 60000
        });

        return {
            success: true,
            imageUrl: response.data.imageUrl || response.data.url,
            jobId: response.data.jobId
        };
    } catch (error) {
        console.error('Nanobanana API 오류:', error.message);
        throw new Error(`포스터 생성 실패: ${error.message}`);
    }
}

async function regeneratePoster(cardNumber, card, brand, editRequest = '') {
    const apiKey = process.env.NANOBANANA_API_KEY;

    if (!apiKey || apiKey === 'your_nanobanana_api_key_here') {
        return {
            success: true,
            imageUrl: null,
            placeholder: true,
            message: 'Nanobanana API 키가 설정되지 않았습니다.'
        };
    }

    try {
        const promptData = buildPosterPrompt(card, brand);
        if (editRequest) {
            promptData.editRequest = editRequest;
        }

        const response = await axios.post(`${NANOBANANA_API_URL}/regenerate`, {
            cardNumber,
            prompt: promptData,
            editRequest
        }, {
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            timeout: 60000
        });

        return {
            success: true,
            imageUrl: response.data.imageUrl || response.data.url
        };
    } catch (error) {
        throw new Error(`포스터 재생성 실패: ${error.message}`);
    }
}

module.exports = { generatePoster, regeneratePoster, buildPosterPrompt };
