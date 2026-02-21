import { useState, useRef, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useCurriculumStore } from '../stores/curriculumStore';
import { useCopyStore } from '../stores/copyStore';

const API_BASE = 'http://localhost:3001/api';

const PRESETS = {
    joksun: { primaryColor: '#384FAD', secondaryColor: '#5357BA', accentColor: '#84F34C' },
    techBlue: { primaryColor: '#0EA5E9', secondaryColor: '#0284C7', accentColor: '#38BDF8' },
    eduGreen: { primaryColor: '#16A34A', secondaryColor: '#059669', accentColor: '#86EFAC' },
    bizNavy: { primaryColor: '#1E3A5F', secondaryColor: '#2D4A7A', accentColor: '#F59E0B' },
    creativeCorall: { primaryColor: '#E11D48', secondaryColor: '#DB2777', accentColor: '#FCD34D' },
};

const SAMPLE_DATA = {
    title: 'AI 실무 완전 정복 — ChatGPT부터 업무자동화까지',
    target: '기업',
    duration: { value: 8, unit: '시간' as const },
    content: `1모듈 (2시간): ChatGPT 프롬프트 엔지니어링 기초
- 효과적인 프롬프트 작성법
- 역할 부여, 컨텍스트 설정, 출력 형식 지정

2모듈 (2시간): 업무 자동화 실습
- 이메일/보고서 자동 작성
- 데이터 분석 및 요약

3모듈 (2시간): AI 도구 통합 활용
- Notion AI, Canva AI, Google Gemini 연동
- 나만의 AI 워크플로우 구축

4모듈 (2시간): 실무 프로젝트
- 실제 업무에 AI 적용 실습
- Q&A 및 개인 맞춤 솔루션`,
    keywords: ['ChatGPT', 'AI 업무자동화', '프롬프트 엔지니어링', 'Gemini', '직장인 AI 활용'],
    instructor: {
        name: '정옥선',
        organization: '한국미래AI협회',
        profile: '한국미래AI협회장 | 챗GPT 공인강사 | AI First 업무혁신 전문가\n기업/공공기관 AI 교육 500회+ 진행 | YouTube "정옥선의 A1" 운영',
    },
};

export default function InputPanel() {
    const { t } = useTranslation();
    const { curriculum, brand, options, setCurriculum, setBrand, setOptions, addImage, images, removeImage } = useCurriculumStore();
    const { setCards, setGenerating, setError } = useCopyStore();
    const [keywordInput, setKeywordInput] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const logoInputRef = useRef<HTMLInputElement>(null);

    const addKeyword = () => {
        const kw = keywordInput.trim();
        if (kw && !curriculum.keywords.includes(kw) && curriculum.keywords.length < 10) {
            setCurriculum({ keywords: [...curriculum.keywords, kw] });
            setKeywordInput('');
        }
    };

    const removeKeyword = (kw: string) => {
        setCurriculum({ keywords: curriculum.keywords.filter((k) => k !== kw) });
    };

    const handleImageUpload = useCallback(async (files: FileList | null) => {
        if (!files) return;
        const arr = Array.from(files).slice(0, 10 - images.length);
        for (const file of arr) {
            const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
            const url = URL.createObjectURL(file);
            addImage({ id, url, description: '', placement: 'cover', order: images.length });
        }
    }, [images, addImage]);

    const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        setBrand({ logoUrl: url });
    };

    const handleGenerateCopy = async () => {
        if (!curriculum.title.trim()) {
            alert('교육 제목을 입력해주세요.');
            return;
        }
        if (!curriculum.content.trim()) {
            alert('커리큘럼 내용을 입력해주세요.');
            return;
        }

        setIsGenerating(true);
        setGenerating(true);
        setError(null);

        try {
            const response = await fetch(`${API_BASE}/copy/generate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ curriculum, options }),
            });

            if (!response.ok) {
                const err = await response.json();
                throw new Error(err.error || '카피 생성에 실패했습니다.');
            }

            const result = await response.json();
            const cards = result.data.cards.map((c: any) => ({
                ...c,
                isCustom: false,
                selectedVariantId: undefined,
            }));
            setCards(cards);
        } catch (e: any) {
            setError(e.message);
            alert('오류: ' + e.message);
        } finally {
            setIsGenerating(false);
            setGenerating(false);
        }
    };

    const handleSampleData = () => {
        setCurriculum(SAMPLE_DATA);
    };

    return (
        <div className="panel input-panel">
            <div className="panel-header">
                <h2>📝 교육 정보 입력</h2>
                <button className="sample-btn" onClick={handleSampleData} title="예시 데이터로 채우기">
                    {t('input.sampleData')}
                </button>
            </div>

            <div className="panel-body">
                {/* 교육 제목 */}
                <div className="form-group">
                    <label htmlFor="edu-title">{t('input.title')} <span className="required">*</span></label>
                    <input
                        id="edu-title"
                        type="text"
                        className="form-input"
                        placeholder={t('input.titlePlaceholder')}
                        value={curriculum.title}
                        onChange={(e) => setCurriculum({ title: e.target.value })}
                    />
                </div>

                {/* 교육 대상 */}
                <div className="form-group">
                    <label htmlFor="edu-target">{t('input.target')}</label>
                    <select
                        id="edu-target"
                        className="form-select"
                        value={curriculum.target}
                        onChange={(e) => setCurriculum({ target: e.target.value })}
                    >
                        <option value="기업">기업</option>
                        <option value="공공기관">공공기관</option>
                        <option value="학교">학교</option>
                        <option value="일반인">일반인</option>
                    </select>
                </div>

                {/* 교육 시간 */}
                <div className="form-group">
                    <label>{t('input.duration')}</label>
                    <div className="duration-row">
                        <input
                            type="number"
                            className="form-input duration-input"
                            min={1}
                            value={curriculum.duration.value}
                            onChange={(e) => setCurriculum({ duration: { ...curriculum.duration, value: Number(e.target.value) } })}
                        />
                        <select
                            className="form-select duration-unit"
                            value={curriculum.duration.unit}
                            onChange={(e) => setCurriculum({ duration: { ...curriculum.duration, unit: e.target.value as any } })}
                        >
                            <option value="시간">시간</option>
                            <option value="일">일</option>
                            <option value="주">주</option>
                        </select>
                    </div>
                </div>

                {/* 커리큘럼 내용 */}
                <div className="form-group">
                    <label htmlFor="edu-curriculum">{t('input.curriculum')} <span className="required">*</span></label>
                    <textarea
                        id="edu-curriculum"
                        className="form-textarea"
                        rows={8}
                        placeholder={t('input.curriculumPlaceholder')}
                        value={curriculum.content}
                        onChange={(e) => setCurriculum({ content: e.target.value })}
                    />
                </div>

                {/* 핵심 키워드 */}
                <div className="form-group">
                    <label>{t('input.keywords')}</label>
                    <div className="keyword-row">
                        <input
                            type="text"
                            className="form-input keyword-input"
                            placeholder={t('input.keywordsPlaceholder')}
                            value={keywordInput}
                            onChange={(e) => setKeywordInput(e.target.value)}
                            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addKeyword(); } }}
                        />
                        <button className="btn-secondary" onClick={addKeyword}>추가</button>
                    </div>
                    {curriculum.keywords.length > 0 && (
                        <div className="keyword-tags">
                            {curriculum.keywords.map((kw) => (
                                <span key={kw} className="keyword-tag">
                                    {kw}
                                    <button onClick={() => removeKeyword(kw)}>×</button>
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                {/* 강사 정보 */}
                <div className="form-section">
                    <h3>👤 강사 정보</h3>
                    <div className="form-group">
                        <label htmlFor="instructor-name">{t('input.instructorName')}</label>
                        <input
                            id="instructor-name"
                            type="text"
                            className="form-input"
                            value={curriculum.instructor.name}
                            onChange={(e) => setCurriculum({ instructor: { ...curriculum.instructor, name: e.target.value } })}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="instructor-org">{t('input.instructorOrg')}</label>
                        <input
                            id="instructor-org"
                            type="text"
                            className="form-input"
                            value={curriculum.instructor.organization}
                            onChange={(e) => setCurriculum({ instructor: { ...curriculum.instructor, organization: e.target.value } })}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="instructor-profile">{t('input.instructorProfile')}</label>
                        <textarea
                            id="instructor-profile"
                            className="form-textarea"
                            rows={3}
                            placeholder={t('input.instructorProfilePlaceholder')}
                            value={curriculum.instructor.profile}
                            onChange={(e) => setCurriculum({ instructor: { ...curriculum.instructor, profile: e.target.value } })}
                        />
                    </div>
                </div>

                {/* 브랜드 설정 */}
                <div className="form-section">
                    <h3>🎨 브랜드 설정</h3>

                    {/* 프리셋 테마 */}
                    <div className="form-group">
                        <label>프리셋 테마</label>
                        <div className="preset-grid">
                            {Object.entries(PRESETS).map(([key, colors]) => (
                                <button
                                    key={key}
                                    className={`preset-btn ${brand.presetTheme === key ? 'active' : ''}`}
                                    onClick={() => setBrand({ ...colors, presetTheme: key })}
                                    style={{ background: `linear-gradient(135deg, ${colors.primaryColor}, ${colors.secondaryColor})` }}
                                >
                                    {key === 'joksun' ? '정옥선 AI' : key === 'techBlue' ? '테크 블루' : key === 'eduGreen' ? '교육 그린' : key === 'bizNavy' ? '비즈니스' : '코랄'}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* 컬러 피커 */}
                    <div className="color-pickers">
                        <div className="color-item">
                            <label>주 컬러</label>
                            <div className="color-input-row">
                                <input type="color" value={brand.primaryColor} onChange={(e) => setBrand({ primaryColor: e.target.value })} />
                                <span>{brand.primaryColor}</span>
                            </div>
                        </div>
                        <div className="color-item">
                            <label>보조 컬러</label>
                            <div className="color-input-row">
                                <input type="color" value={brand.secondaryColor} onChange={(e) => setBrand({ secondaryColor: e.target.value })} />
                                <span>{brand.secondaryColor}</span>
                            </div>
                        </div>
                        <div className="color-item">
                            <label>강조 컬러 (CTA)</label>
                            <div className="color-input-row">
                                <input type="color" value={brand.accentColor} onChange={(e) => setBrand({ accentColor: e.target.value })} />
                                <span>{brand.accentColor}</span>
                            </div>
                        </div>
                    </div>

                    {/* 로고 업로드 */}
                    <div className="form-group">
                        <label>로고 이미지 업로드</label>
                        <div className="logo-upload-area" onClick={() => logoInputRef.current?.click()}>
                            {brand.logoUrl && brand.logoUrl !== '/ai-logo.png' ? (
                                <img src={brand.logoUrl} alt="로고" className="logo-preview" />
                            ) : (
                                <div className="logo-placeholder">
                                    <img src="/ai-logo.png" alt="기본 AI 로고" className="logo-preview" />
                                    <span>클릭하여 커스텀 로고 업로드</span>
                                </div>
                            )}
                        </div>
                        <input ref={logoInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleLogoUpload} />
                    </div>
                </div>

                {/* 이미지 업로드 */}
                <div className="form-section">
                    <h3>🖼️ 이미지 업로드 ({images.length}/10)</h3>
                    <div
                        className="image-upload-area"
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => { e.preventDefault(); handleImageUpload(e.dataTransfer.files); }}
                    >
                        <div className="upload-icon">📁</div>
                        <p>{t('input.imageUploadDesc')}</p>
                    </div>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        multiple
                        style={{ display: 'none' }}
                        onChange={(e) => handleImageUpload(e.target.files)}
                    />

                    {images.length > 0 && (
                        <div className="image-list">
                            {images.map((img) => (
                                <div key={img.id} className="image-item">
                                    <img src={img.url} alt="" className="image-thumb" />
                                    <div className="image-meta">
                                        <input
                                            type="text"
                                            className="form-input"
                                            placeholder="이미지 설명"
                                            value={img.description}
                                            onChange={(e) => useCurriculumStore.getState().updateImage(img.id, { description: e.target.value })}
                                        />
                                        <select
                                            className="form-select"
                                            value={img.placement}
                                            onChange={(e) => useCurriculumStore.getState().updateImage(img.id, { placement: e.target.value as any })}
                                        >
                                            <option value="cover">커버</option>
                                            <option value="instructor">강사 소개</option>
                                            <option value="curriculum">커리큘럼</option>
                                            <option value="benefits">혜택</option>
                                            <option value="testimonials">후기</option>
                                        </select>
                                    </div>
                                    <button className="image-remove" onClick={() => removeImage(img.id)}>×</button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* 생성 옵션 */}
                <div className="form-section">
                    <h3>⚙️ 생성 옵션</h3>
                    <div className="form-group">
                        <label>카피 톤</label>
                        <div className="option-pills">
                            {(['전문적', '친근한', '열정적', '신뢰감', '혁신적'] as const).map((tone) => (
                                <button
                                    key={tone}
                                    className={`pill ${options.tone === tone ? 'active' : ''}`}
                                    onClick={() => setOptions({ tone })}
                                >
                                    {tone}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="form-group">
                        <label>포스터 스타일</label>
                        <div className="option-pills">
                            {(['미니멀', '비즈니스', '크리에이티브', '교육특화'] as const).map((style) => (
                                <button
                                    key={style}
                                    className={`pill ${options.style === style ? 'active' : ''}`}
                                    onClick={() => setOptions({ style })}
                                >
                                    {style}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 카피 생성 버튼 */}
                <button
                    id="generate-copy-btn"
                    className="btn-primary generate-btn"
                    onClick={handleGenerateCopy}
                    disabled={isGenerating}
                >
                    {isGenerating ? (
                        <><span className="spinner"></span> 카피 생성 중...</>
                    ) : (
                        t('input.generateCopy')
                    )}
                </button>
            </div>
        </div>
    );
}
