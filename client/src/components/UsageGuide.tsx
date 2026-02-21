import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../stores/themeStore';

export default function UsageGuide() {
    const { t } = useTranslation();
    const { theme } = useThemeStore();
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        // 첫 방문 시 자동 펼침
        const seen = localStorage.getItem('edupage_guide_seen');
        if (!seen) {
            setIsOpen(true);
            localStorage.setItem('edupage_guide_seen', '1');
        }
    }, []);

    return (
        <div className={`usage-guide ${isOpen ? 'open' : ''}`}>
            <button
                className="guide-toggle"
                onClick={() => setIsOpen((v) => !v)}
                aria-expanded={isOpen}
            >
                <span>❗ {t('header.guide')}</span>
                <span className="guide-arrow">{isOpen ? '▲' : '▼'}</span>
            </button>

            <div className={`guide-body ${isOpen ? 'expanded' : 'collapsed'}`}>
                <div className="guide-content">
                    <div className="guide-steps">
                        {[1, 2, 3, 4].map((step) => (
                            <div key={step} className="guide-step">
                                <div className="step-header">
                                    <span className="step-pin">📌</span>
                                    <strong>{t(`guide.step${step}.title`)}</strong>
                                </div>
                                <ul className="step-details">
                                    <li>{t(`guide.step${step}.desc1`)}</li>
                                    <li>{t(`guide.step${step}.desc2`)}</li>
                                </ul>
                            </div>
                        ))}
                    </div>
                    <div className="guide-tips">
                        <p>💡 {t('guide.tip1')}</p>
                        <p>💡 {t('guide.tip2')}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
