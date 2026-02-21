import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useCopyStore } from '../stores/copyStore';
import { usePosterStore } from '../stores/posterStore';
import { useCurriculumStore } from '../stores/curriculumStore';
import type { CardCopy, CopyVariant } from '../../../shared/types';

const API_BASE = 'http://localhost:3001/api';

const CARD_LABELS: Record<number, string> = {
    1: '🎯 커버 / 타이틀',
    2: '❓ 문제제기 / Why',
    3: '👤 강사 소개',
    4: '📚 커리큘럼 요약',
    5: '✨ 기대효과 / 혜택',
    6: '⭐ 수강 후기 / 신뢰',
    7: '🔥 CTA / 등록 안내',
};

function CopyCard({ card }: { card: CardCopy }) {
    const { t } = useTranslation();
    const { selectVariant, setCustomText, setIsCustom, updateCard } = useCopyStore();
    const { curriculum, options } = useCurriculumStore();
    const [isRegenerating, setIsRegenerating] = useState(false);
    const [customMain, setCustomMain] = useState(card.customText?.mainCopy || '');
    const [customSub, setCustomSub] = useState(card.customText?.subCopy || '');
    const [customBody, setCustomBody] = useState(card.customText?.bodyCopy || '');
    const [customCta, setCustomCta] = useState(card.customText?.cta || '');

    const selectedVariant = card.variants.find((v) => v.id === card.selectedVariantId);

    const handleRegenerate = async () => {
        setIsRegenerating(true);
        try {
            const res = await fetch(`${API_BASE}/copy/regenerate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cardNumber: card.cardNumber, curriculum, options }),
            });
            if (!res.ok) throw new Error('재생성 실패');
            const data = await res.json();
            updateCard(card.cardNumber, { variants: data.data.variants, selectedVariantId: undefined, isCustom: false });
        } catch (e: any) {
            alert('재생성 오류: ' + e.message);
        } finally {
            setIsRegenerating(false);
        }
    };

    const isSelected = !!card.selectedVariantId || (card.isCustom && !!customMain);

    return (
        <div className={`copy-card ${isSelected ? 'selected' : ''}`}>
            <div className="copy-card-header">
                <span className="copy-card-title">{CARD_LABELS[card.cardNumber]}</span>
                {isSelected && <span className="selected-badge">✓ 선택됨</span>}
            </div>

            <div className="copy-variants">
                {card.variants.map((variant, idx) => {
                    const label = ['A', 'B', 'C'][idx];
                    return (
                        <label
                            key={variant.id}
                            className={`variant-option ${card.selectedVariantId === variant.id ? 'active' : ''}`}
                        >
                            <input
                                type="radio"
                                name={`card-${card.cardNumber}`}
                                checked={card.selectedVariantId === variant.id}
                                onChange={() => selectVariant(card.cardNumber, variant.id)}
                            />
                            <div className="variant-content">
                                <span className="variant-label">안 {label}</span>
                                <div className="variant-main">{variant.mainCopy}</div>
                                <div className="variant-sub">{variant.subCopy}</div>
                                {variant.bodyCopy && <div className="variant-body">{variant.bodyCopy}</div>}
                                {variant.cta && <div className="variant-cta">🔥 {variant.cta}</div>}
                            </div>
                        </label>
                    );
                })}

                {/* 직접 입력 */}
                <label className={`variant-option custom-option ${card.isCustom ? 'active' : ''}`}>
                    <input
                        type="radio"
                        name={`card-${card.cardNumber}`}
                        checked={card.isCustom}
                        onChange={() => setIsCustom(card.cardNumber, true)}
                    />
                    <div className="variant-content">
                        <span className="variant-label">✍️ 직접 입력</span>
                        {card.isCustom && (
                            <div className="custom-inputs">
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="메인 카피 (헤드라인)"
                                    value={customMain}
                                    onChange={(e) => {
                                        setCustomMain(e.target.value);
                                        setCustomText(card.cardNumber, { mainCopy: e.target.value, subCopy: customSub, bodyCopy: customBody, cta: customCta });
                                    }}
                                />
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="서브 카피"
                                    value={customSub}
                                    onChange={(e) => {
                                        setCustomSub(e.target.value);
                                        setCustomText(card.cardNumber, { mainCopy: customMain, subCopy: e.target.value, bodyCopy: customBody, cta: customCta });
                                    }}
                                />
                                <textarea
                                    className="form-textarea"
                                    rows={3}
                                    placeholder="설명 문구"
                                    value={customBody}
                                    onChange={(e) => {
                                        setCustomBody(e.target.value);
                                        setCustomText(card.cardNumber, { mainCopy: customMain, subCopy: customSub, bodyCopy: e.target.value, cta: customCta });
                                    }}
                                />
                                {(card.cardNumber === 1 || card.cardNumber === 7) && (
                                    <input
                                        type="text"
                                        className="form-input"
                                        placeholder="CTA 문구"
                                        value={customCta}
                                        onChange={(e) => {
                                            setCustomCta(e.target.value);
                                            setCustomText(card.cardNumber, { mainCopy: customMain, subCopy: customSub, bodyCopy: customBody, cta: e.target.value });
                                        }}
                                    />
                                )}
                            </div>
                        )}
                    </div>
                </label>
            </div>

            <button
                className="regenerate-btn"
                onClick={handleRegenerate}
                disabled={isRegenerating}
            >
                {isRegenerating ? '⏳ 재생성 중...' : '🔄 다른 문구 생성'}
            </button>
        </div>
    );
}

export default function CopyPanel() {
    const { t } = useTranslation();
    const { cards, isGenerating, error, isAllSelected } = useCopyStore();
    const { setPosters, setGenerating, setError } = usePosterStore();
    const { curriculum, brand, images } = useCurriculumStore();
    const [isPosterGenerating, setIsPosterGenerating] = useState(false);

    const handleGeneratePosters = async () => {
        if (!isAllSelected()) {
            alert('모든 카드의 카피를 선택하거나 직접 입력하세요.');
            return;
        }

        setIsPosterGenerating(true);
        setGenerating(true);
        setError(null);

        try {
            // 카드별 선택된 카피 데이터 구성
            const cardData = cards.map((card) => {
                const variant = card.isCustom
                    ? card.customText
                    : card.variants.find((v) => v.id === card.selectedVariantId);
                return {
                    cardNumber: card.cardNumber,
                    mainCopy: variant?.mainCopy || '',
                    subCopy: variant?.subCopy || '',
                    bodyCopy: variant?.bodyCopy || '',
                    cta: variant?.cta || '',
                    assignedImages: images.filter((img) => {
                        if (card.cardNumber === 1) return img.placement === 'cover';
                        if (card.cardNumber === 3) return img.placement === 'instructor';
                        if (card.cardNumber === 4) return img.placement === 'curriculum';
                        if (card.cardNumber === 5) return img.placement === 'benefits';
                        if (card.cardNumber === 6) return img.placement === 'testimonials';
                        return false;
                    }).map((img) => img.url),
                };
            });

            const res = await fetch(`${API_BASE}/poster/generate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cards: cardData, brand }),
            });

            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.error || '포스터 생성 실패');
            }

            const result = await res.json();
            const posters = result.data.map((p: any) => ({
                cardNumber: p.cardNumber,
                imageUrl: p.imageUrl || '',
                textContent: {
                    mainCopy: cardData.find((c) => c.cardNumber === p.cardNumber)?.mainCopy || '',
                    subCopy: cardData.find((c) => c.cardNumber === p.cardNumber)?.subCopy || '',
                    bodyCopy: cardData.find((c) => c.cardNumber === p.cardNumber)?.bodyCopy || '',
                    cta: cardData.find((c) => c.cardNumber === p.cardNumber)?.cta,
                },
                placeholder: p.placeholder,
            }));

            setPosters(posters);
        } catch (e: any) {
            setError(e.message);
            alert('포스터 생성 오류: ' + e.message);
        } finally {
            setIsPosterGenerating(false);
            setGenerating(false);
        }
    };

    return (
        <div className="panel copy-panel">
            <div className="panel-header">
                <h2>✨ 카피라이팅 선택</h2>
                {cards.length > 0 && (
                    <span className="completion-badge">
                        {cards.filter((c) => c.selectedVariantId || (c.isCustom && c.customText?.mainCopy)).length}/7 완료
                    </span>
                )}
            </div>

            <div className="panel-body">
                {isGenerating && (
                    <div className="generating-state">
                        <div className="big-spinner"></div>
                        <p>Gemini AI가 카피를 생성 중입니다...</p>
                        <p className="generating-sub">7가지 유형 × 3개 대안 = 총 21개 문구</p>
                    </div>
                )}

                {!isGenerating && error && (
                    <div className="error-state">
                        <p>❌ {error}</p>
                    </div>
                )}

                {!isGenerating && cards.length === 0 && !error && (
                    <div className="empty-state">
                        <div className="empty-icon">✨</div>
                        <p>좌측에서 교육 정보를 입력하고</p>
                        <p><strong>[✨ 카피 생성]</strong> 버튼을 눌러주세요.</p>
                    </div>
                )}

                {!isGenerating && cards.length > 0 && (
                    <>
                        <div className="copy-cards">
                            {cards.map((card) => (
                                <CopyCard key={card.cardNumber} card={card} />
                            ))}
                        </div>

                        <div className="poster-generate-area">
                            <button
                                id="generate-poster-btn"
                                className={`btn-primary generate-btn poster-btn ${isAllSelected() ? 'ready' : ''}`}
                                onClick={handleGeneratePosters}
                                disabled={isPosterGenerating || !isAllSelected()}
                            >
                                {isPosterGenerating ? (
                                    <><span className="spinner"></span> 포스터 생성 중...</>
                                ) : (
                                    <>🎨 포스터 생성 {isAllSelected() ? '(준비 완료!)' : `(${cards.filter((c) => c.selectedVariantId || (c.isCustom && c.customText?.mainCopy)).length}/7 선택)`}</>
                                )}
                            </button>
                            {!isAllSelected() && (
                                <p className="poster-hint">모든 카드의 카피를 선택해야 포스터를 생성할 수 있습니다.</p>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
