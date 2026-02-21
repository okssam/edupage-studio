const { GoogleGenAI } = require('@google/genai');
const { buildCopyPrompt } = require('../prompts/copywriting');

let ai = null;

function getAI() {
    if (!ai) {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) throw new Error('GEMINI_API_KEY가 설정되지 않았습니다.');
        ai = new GoogleGenAI({ apiKey });
    }
    return ai;
}

async function generateCopy(curriculum, options = {}) {
    const client = getAI();
    const { tone = '전문적', language = 'ko' } = options;
    const prompt = buildCopyPrompt(curriculum, tone, language);

    const response = await client.models.generateContent({
        model: 'gemini-2.0-flash',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
        }
    });

    const text = response.text;
    try {
        const parsed = JSON.parse(text);
        return parsed;
    } catch (e) {
        // JSON 파싱 실패 시 텍스트에서 추출 시도
        const match = text.match(/\{[\s\S]*\}/);
        if (match) return JSON.parse(match[0]);
        throw new Error('Gemini 응답 파싱 실패: ' + text.substring(0, 200));
    }
}

async function regenerateCard(cardNumber, curriculum, options = {}) {
    const client = getAI();
    const { tone = '전문적', language = 'ko' } = options;

    const cardTypeMap = {
        1: '커버/타이틀',
        2: '문제제기/Why',
        3: '강사소개',
        4: '커리큘럼요약',
        5: '기대효과/혜택',
        6: '후기/신뢰',
        7: 'CTA/등록안내',
    };

    const prompt = `교육 "${curriculum.title}"에 대한 카드${cardNumber}(${cardTypeMap[cardNumber]}) 카피를 ${tone} 톤으로 3개 작성하세요.

강사: ${curriculum.instructor?.name}, ${curriculum.instructor?.organization}
대상: ${curriculum.target}
내용: ${curriculum.content?.substring(0, 300)}

JSON 형식으로만 응답:
{
  "variants": [
    { "id": "${cardNumber}a", "mainCopy": "...", "subCopy": "...", "bodyCopy": "..."${cardNumber === 1 || cardNumber === 7 ? ', "cta": "..."' : ''} },
    { "id": "${cardNumber}b", "mainCopy": "...", "subCopy": "...", "bodyCopy": "..."${cardNumber === 1 || cardNumber === 7 ? ', "cta": "..."' : ''} },
    { "id": "${cardNumber}c", "mainCopy": "...", "subCopy": "...", "bodyCopy": "..."${cardNumber === 1 || cardNumber === 7 ? ', "cta": "..."' : ''} }
  ]
}`;

    const response = await client.models.generateContent({
        model: 'gemini-2.0-flash',
        contents: prompt,
        config: { responseMimeType: 'application/json' }
    });

    const text = response.text;
    try {
        return JSON.parse(text);
    } catch (e) {
        const match = text.match(/\{[\s\S]*\}/);
        if (match) return JSON.parse(match[0]);
        throw new Error('재생성 응답 파싱 실패');
    }
}

module.exports = { generateCopy, regenerateCard };
