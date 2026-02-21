import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import JSZip from 'jszip';
import { usePosterStore } from '../stores/posterStore';
import { useCurriculumStore } from '../stores/curriculumStore';
import type { PosterCard } from '../../../shared/types';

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

const CARD_BG_COLORS: Record<number, string> = {
    1: 'linear-gradient(135deg, #384FAD 0%, #4350C0 100%)',
    2: 'linear-gradient(135deg, #3F4DBF 0%, #5357BA 100%)',
    3: 'linear-gradient(135deg, #4A55C8 0%, #5357BA 100%)',
    4: 'linear-gradient(135deg, #5357BA 0%, #7060C8 100%)',
    5: 'linear-gradient(135deg, #6B5FC6 0%, #9C6BD6 100%)',
    6: 'linear-gradient(135deg, #8A60CC 0%, #9C6BD6 100%)',
    7: 'linear-gradient(135deg, #A340F2 0%, #84F34C 100%)',
};

function PosterPlaceholder({ poster, brand }: { poster: PosterCard; brand: any }) {
    const { textContent, cardNumber } = poster;
    const bg = brand.primaryColor || '#384FAD';

    return (
        <div
            className="poster-placeholder-visual"
            style={{ background: CARD_BG_COLORS[cardNumber] }}
        >
            {/* 카드 번호 배지 */}
            <div className="poster-badge">{cardNumber}/7</div>

            {/* 로고 */}
            <div className="poster-logo-area">
                <img src={brand.logoUrl || '/ai-logo.png'} alt="AI 로고" className="poster-logo-img" />
                <span className="poster-brand-name">정옥선 AI 넘버원</span>
            </div>

            {/* 텍스트 */}
            <div className="poster-text-area">
                {textContent.mainCopy && (
                    <div className="poster-main-copy">{textContent.mainCopy}</div>
                )}
                {textContent.subCopy && (
                    <div className="poster-sub-copy">{textContent.subCopy}</div>
                )}
                {textContent.bodyCopy && (
                    <div className="poster-body-copy">{textContent.bodyCopy}</div>
                )}
                {textContent.cta && (
                    <div className="poster-cta-btn">{textContent.cta}</div>
                )}
            </div>

            <div className="poster-watermark">한국미래AI협회</div>
            <div className="poster-api-notice">🎨 Nanobanana API 연동 시 고해상도 포스터 생성</div>
        </div>
    );
}

function PosterCardItem({ poster }: { poster: PosterCard }) {
    const { t } = useTranslation();
    const { updatePoster, selectedCards, toggleSelect } = usePosterStore();
    const { brand } = useCurriculumStore();
    const [editRequest, setEditRequest] = useState('');
    const [isRegenerating, setIsRegenerating] = useState(false);
    const [copiedField, setCopiedField] = useState<string | null>(null);
    const isSelected = selectedCards.includes(poster.cardNumber);

    const copyText = async (text: string, field: string) => {
        await navigator.clipboard.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
    };

    const downloadText = () => {
        const txt = `=== 포스터 ${poster.cardNumber}/7: ${CARD_LABELS[poster.cardNumber]} ===\n\n메인카피: ${poster.textContent.mainCopy}\n서브카피: ${poster.textContent.subCopy}\n설명: ${poster.textContent.bodyCopy}${poster.textContent.cta ? '\nCTA: ' + poster.textContent.cta : ''}`;
        const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `포스터_${poster.cardNumber}_카피.txt`;
        a.click();
    };

    const handleRegenerate = async () => {
        setIsRegenerating(true);
        try {
            const cardData = {
                cardNumber: poster.cardNumber,
                mainCopy: poster.textContent.mainCopy,
                subCopy: poster.textContent.subCopy,
                bodyCopy: poster.textContent.bodyCopy,
                cta: poster.textContent.cta,
            };
            const res = await fetch(`${API_BASE}/poster/${poster.cardNumber}/${editRequest ? 'edit' : 'regenerate'}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ card: cardData, brand, editRequest }),
            });
            const data = await res.json();
            if (data.success) {
                updatePoster(poster.cardNumber, { imageUrl: data.data.imageUrl || '' });
                setEditRequest('');
            }
        } catch (e: any) {
            alert('재생성 오류: ' + e.message);
        } finally {
            setIsRegenerating(false);
        }
    };

    return (
        <div className={`poster-card ${isSelected ? 'selected' : ''}`}>
            <div className="poster-card-header">
                <div className="poster-card-title-row">
                    <input
                        type="checkbox"
                        className="poster-checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelect(poster.cardNumber)}
                        title="다운로드 선택"
                    />
                    <span className="poster-card-label">{CARD_LABELS[poster.cardNumber]}</span>
                    <span className="poster-card-num">{poster.cardNumber}/7</span>
                </div>
                <button
                    className="regen-btn"
                    onClick={handleRegenerate}
                    disabled={isRegenerating}
                    title="재생성"
                >
                    {isRegenerating ? '⏳' : '🔄'}
                </button>
            </div>

            {/* 포스터 비주얼 */}
            <div className="poster-image-container">
                {poster.imageUrl ? (
                    <img src={poster.imageUrl} alt={`포스터 ${poster.cardNumber}`} className="poster-image" />
                ) : (
                    <PosterPlaceholder poster={poster} brand={brand} />
                )}
            </div>

            {/* 수정 요청 */}
            <div className="edit-request-row">
                <input
                    type="text"
                    className="form-input edit-request-input"
                    placeholder="수정 요청 (예: 배경을 더 밝게 해줘)"
                    value={editRequest}
                    onChange={(e) => setEditRequest(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleRegenerate(); }}
                />
                <button
                    className="btn-secondary"
                    onClick={handleRegenerate}
                    disabled={isRegenerating || !editRequest}
                >
                    적용
                </button>
            </div>

            {/* 텍스트 복사 */}
            <div className="text-copy-section">
                <div className="text-copy-row">
                    <span className="text-label">메인카피</span>
                    <span className="text-value">{poster.textContent.mainCopy}</span>
                    <button className={`copy-btn ${copiedField === 'main' ? 'copied' : ''}`} onClick={() => copyText(poster.textContent.mainCopy, 'main')}>
                        {copiedField === 'main' ? '✓ 복사됨!' : '📋'}
                    </button>
                </div>
                <div className="text-copy-row">
                    <span className="text-label">서브카피</span>
                    <span className="text-value">{poster.textContent.subCopy}</span>
                    <button className={`copy-btn ${copiedField === 'sub' ? 'copied' : ''}`} onClick={() => copyText(poster.textContent.subCopy, 'sub')}>
                        {copiedField === 'sub' ? '✓ 복사됨!' : '📋'}
                    </button>
                </div>
                {poster.textContent.bodyCopy && (
                    <div className="text-copy-row">
                        <span className="text-label">설명</span>
                        <span className="text-value">{poster.textContent.bodyCopy}</span>
                        <button className={`copy-btn ${copiedField === 'body' ? 'copied' : ''}`} onClick={() => copyText(poster.textContent.bodyCopy, 'body')}>
                            {copiedField === 'body' ? '✓ 복사됨!' : '📋'}
                        </button>
                    </div>
                )}
                <div className="text-copy-all">
                    <button
                        className={`copy-all-btn ${copiedField === 'all' ? 'copied' : ''}`}
                        onClick={() => copyText(
                            `${poster.textContent.mainCopy}\n${poster.textContent.subCopy}\n${poster.textContent.bodyCopy}${poster.textContent.cta ? '\n' + poster.textContent.cta : ''}`,
                            'all'
                        )}
                    >
                        {copiedField === 'all' ? '✓ 전체 복사됨!' : '📋 전체 텍스트 복사'}
                    </button>
                </div>
            </div>

            {/* 다운로드 버튼 */}
            <div className="poster-download-row">
                {poster.imageUrl && (
                    <a href={poster.imageUrl} download={`poster_${poster.cardNumber}.png`} className="btn-download">
                        📥 이미지 다운로드
                    </a>
                )}
                <button className="btn-download-text" onClick={downloadText}>
                    📄 텍스트 다운로드
                </button>
            </div>
        </div>
    );
}

export default function PosterPanel() {
    const { t } = useTranslation();
    const { posters, isGenerating, generatingCard, selectedCards, selectAll, clearSelection } = usePosterStore();

    const downloadAllTexts = () => {
        const txt = posters.map((p) =>
            `=== 포스터 ${p.cardNumber}/7: ${CARD_LABELS[p.cardNumber]} ===\n메인: ${p.textContent.mainCopy}\n서브: ${p.textContent.subCopy}\n설명: ${p.textContent.bodyCopy}${p.textContent.cta ? '\nCTA: ' + p.textContent.cta : ''}`
        ).join('\n\n' + '─'.repeat(50) + '\n\n');

        const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = '전체_카피_텍스트.txt';
        a.click();
    };

    const downloadSelectedZip = async () => {
        const targets = posters.filter((p) =>
            selectedCards.length > 0 ? selectedCards.includes(p.cardNumber) : true
        );
        if (targets.length === 0) return alert('다운로드할 포스터를 선택하세요.');

        const hasImages = targets.some((p) => p.imageUrl);
        if (!hasImages) {
            // 이미지 없으면 텍스트만 ZIP
            const zip = new JSZip();
            targets.forEach((p) => {
                zip.file(`poster_${p.cardNumber}_카피.txt`,
                    `메인: ${p.textContent.mainCopy}\n서브: ${p.textContent.subCopy}\n설명: ${p.textContent.bodyCopy}`);
            });
            const blob = await zip.generateAsync({ type: 'blob' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = '포스터_카피_선택.zip';
            a.click();
            return;
        }

        const zip = new JSZip();
        for (const p of targets) {
            if (p.imageUrl) {
                try {
                    const res = await fetch(p.imageUrl);
                    const blob = await res.blob();
                    zip.file(`poster_${p.cardNumber}.png`, blob);
                } catch { }
            }
        }
        const zipBlob = await zip.generateAsync({ type: 'blob' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(zipBlob);
        a.download = '포스터_선택.zip';
        a.click();
    };

    return (
        <div className="panel poster-panel">
            <div className="panel-header">
                <h2>🎨 포스터 미리보기</h2>
                {posters.length > 0 && (
                    <div className="select-controls">
                        <button className="text-btn" onClick={selectedCards.length === posters.length ? clearSelection : selectAll}>
                            {selectedCards.length === posters.length ? '선택 해제' : '전체 선택'}
                        </button>
                    </div>
                )}
            </div>

            <div className="panel-body">
                {isGenerating && (
                    <div className="generating-state">
                        <div className="big-spinner"></div>
                        <p>Nanobanana AI가 포스터를 생성 중입니다...</p>
                        {generatingCard && <p className="generating-sub">카드 {generatingCard}/7 처리 중...</p>}
                        <div className="skeleton-cards">
                            {[1, 2, 3].map((i) => <div key={i} className="skeleton-card skeleton-pulse"></div>)}
                        </div>
                    </div>
                )}

                {!isGenerating && posters.length === 0 && (
                    <div className="empty-state">
                        <div className="empty-icon">🎨</div>
                        <p>카피를 선택하고</p>
                        <p><strong>[🎨 포스터 생성]</strong> 버튼을 누르면</p>
                        <p>세로형 포스터 7장이 생성됩니다.</p>
                    </div>
                )}

                {!isGenerating && posters.length > 0 && (
                    <>
                        {/* 포스터 목록 */}
                        <div className="poster-cards">
                            {posters.map((poster) => (
                                <PosterCardItem key={poster.cardNumber} poster={poster} />
                            ))}
                        </div>

                        {/* 하단 전체 다운로드 바 */}
                        <div className="download-bar">
                            <div className="download-bar-warning">
                                ⚠️ 다운로드하지 않으면 사라집니다!
                            </div>
                            <div className="download-bar-buttons">
                                <button className="btn-download-all" onClick={() => downloadSelectedZip()}>
                                    📥 전체 이미지 다운로드 (ZIP)
                                </button>
                                <button className="btn-download-all-text" onClick={downloadAllTexts}>
                                    📄 전체 텍스트 다운로드
                                </button>
                                {selectedCards.length > 0 && (
                                    <button className="btn-download-selected" onClick={downloadSelectedZip}>
                                        📥 선택 다운로드 ({selectedCards.length}장)
                                    </button>
                                )}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
