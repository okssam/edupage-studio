const CARD_REQUIREMENTS = {
    card1_cover: {
        type: "커버/타이틀",
        instruction: "강렬한 헤드라인과 교육의 핵심 가치를 한 줄로. 서브카피로 부연 설명. CTA로 행동 유도.",
        fields: ["mainCopy", "subCopy", "bodyCopy", "cta"]
    },
    card2_problem: {
        type: "문제제기/Why",
        instruction: "대상 학습자의 현재 고민과 문제를 공감적으로 제시. '이런 고민 있으시죠?' 형태.",
        fields: ["mainCopy", "subCopy", "bodyCopy"]
    },
    card3_instructor: {
        type: "강사소개",
        instruction: "강사의 전문성과 경험을 신뢰감 있게 전달. 핵심 이력 강조.",
        fields: ["mainCopy", "subCopy", "bodyCopy"]
    },
    card4_curriculum: {
        type: "커리큘럼요약",
        instruction: "모듈/세션별 핵심 학습 포인트를 간결하게 요약. 번호 리스트 형태.",
        fields: ["mainCopy", "subCopy", "bodyCopy"]
    },
    card5_benefits: {
        type: "기대효과/혜택",
        instruction: "교육 후 구체적인 변화와 성과를 수치나 비교로 표현.",
        fields: ["mainCopy", "subCopy", "bodyCopy"]
    },
    card6_testimonials: {
        type: "후기/신뢰",
        instruction: "수강생 관점의 추천 문구. 실제 후기 느낌으로. 수료 통계 포함.",
        fields: ["mainCopy", "subCopy", "bodyCopy"]
    },
    card7_cta: {
        type: "CTA/등록안내",
        instruction: "등록을 유도하는 강력한 마무리. 일정, 혜택, 긴급성 포함.",
        fields: ["mainCopy", "subCopy", "bodyCopy", "cta"]
    }
};

function buildCopyPrompt(curriculum, tone, language = 'ko') {
    const langNote = language === 'en' ? 'Write all copy in English.' : '모든 카피는 한국어로 작성하세요.';

    return `당신은 교육 마케팅 전문 카피라이터입니다.

아래 교육 커리큘럼을 기반으로 교육 상세페이지용 카피를 작성하세요.
총 7가지 유형의 카드에 대해 각각 3개의 대안 문구를 생성합니다.

[교육 정보]
- 제목: ${curriculum.title}
- 대상: ${curriculum.target}
- 시간: ${curriculum.duration?.value}${curriculum.duration?.unit}
- 커리큘럼: ${curriculum.content}
- 키워드: ${curriculum.keywords?.join(', ')}
- 강사: ${curriculum.instructor?.name} | ${curriculum.instructor?.organization}
- 강사 프로필: ${curriculum.instructor?.profile}

[톤/스타일]
${tone} 톤으로 작성하세요.

[카드 유형별 요구사항]
카드1 (커버): 강렬한 헤드라인 + 서브카피 + CTA → 3개 안
카드2 (문제제기): 공감형 문제 제기 → 3개 안
카드3 (강사소개): 전문성/신뢰 전달 → 3개 안
카드4 (커리큘럼): 모듈별 핵심 요약 → 3개 안
카드5 (기대효과): 구체적 변화/수치 → 3개 안
카드6 (후기/신뢰): 수강생 관점 추천 → 3개 안
카드7 (CTA): 등록 유도 마무리 → 3개 안

${langNote}

반드시 아래 JSON 형식으로만 응답하세요 (다른 텍스트 없이):
{
  "cards": [
    {
      "cardNumber": 1,
      "cardType": "커버/타이틀",
      "variants": [
        {
          "id": "1a",
          "mainCopy": "메인 헤드라인 (짧고 임팩트 있게)",
          "subCopy": "서브 카피 (1-2줄)",
          "bodyCopy": "설명 문구 (2-3줄, 구체적)",
          "cta": "CTA 문구"
        },
        { "id": "1b", "mainCopy": "...", "subCopy": "...", "bodyCopy": "...", "cta": "..." },
        { "id": "1c", "mainCopy": "...", "subCopy": "...", "bodyCopy": "...", "cta": "..." }
      ]
    },
    {
      "cardNumber": 2,
      "cardType": "문제제기/Why",
      "variants": [
        { "id": "2a", "mainCopy": "...", "subCopy": "...", "bodyCopy": "..." },
        { "id": "2b", "mainCopy": "...", "subCopy": "...", "bodyCopy": "..." },
        { "id": "2c", "mainCopy": "...", "subCopy": "...", "bodyCopy": "..." }
      ]
    },
    {
      "cardNumber": 3,
      "cardType": "강사소개",
      "variants": [
        { "id": "3a", "mainCopy": "...", "subCopy": "...", "bodyCopy": "..." },
        { "id": "3b", "mainCopy": "...", "subCopy": "...", "bodyCopy": "..." },
        { "id": "3c", "mainCopy": "...", "subCopy": "...", "bodyCopy": "..." }
      ]
    },
    {
      "cardNumber": 4,
      "cardType": "커리큘럼요약",
      "variants": [
        { "id": "4a", "mainCopy": "...", "subCopy": "...", "bodyCopy": "..." },
        { "id": "4b", "mainCopy": "...", "subCopy": "...", "bodyCopy": "..." },
        { "id": "4c", "mainCopy": "...", "subCopy": "...", "bodyCopy": "..." }
      ]
    },
    {
      "cardNumber": 5,
      "cardType": "기대효과/혜택",
      "variants": [
        { "id": "5a", "mainCopy": "...", "subCopy": "...", "bodyCopy": "..." },
        { "id": "5b", "mainCopy": "...", "subCopy": "...", "bodyCopy": "..." },
        { "id": "5c", "mainCopy": "...", "subCopy": "...", "bodyCopy": "..." }
      ]
    },
    {
      "cardNumber": 6,
      "cardType": "후기/신뢰",
      "variants": [
        { "id": "6a", "mainCopy": "...", "subCopy": "...", "bodyCopy": "..." },
        { "id": "6b", "mainCopy": "...", "subCopy": "...", "bodyCopy": "..." },
        { "id": "6c", "mainCopy": "...", "subCopy": "...", "bodyCopy": "..." }
      ]
    },
    {
      "cardNumber": 7,
      "cardType": "CTA/등록안내",
      "variants": [
        { "id": "7a", "mainCopy": "...", "subCopy": "...", "bodyCopy": "...", "cta": "..." },
        { "id": "7b", "mainCopy": "...", "subCopy": "...", "bodyCopy": "...", "cta": "..." },
        { "id": "7c", "mainCopy": "...", "subCopy": "...", "bodyCopy": "...", "cta": "..." }
      ]
    }
  ]
}`;
}

module.exports = { CARD_REQUIREMENTS, buildCopyPrompt };
