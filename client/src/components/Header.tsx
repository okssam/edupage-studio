import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../stores/themeStore';
import UsageGuide from './UsageGuide';

export default function Header() {
    const { t, i18n } = useTranslation();
    const { theme, toggleTheme } = useThemeStore();

    const toggleLang = () => {
        i18n.changeLanguage(i18n.language === 'ko' ? 'en' : 'ko');
    };

    return (
        <header className="app-header">
            <div className="header-inner">
                {/* 브랜드 로고 영역 */}
                <div className="header-brand">
                    <img src="/ai-logo.png" alt="AI Logo" className="header-logo" />
                    <div className="brand-texts">
                        <span className="brand-name">{t('header.brand')}</span>
                        <span className="brand-org">{t('header.org')}</span>
                    </div>
                </div>

                {/* 오른쪽 컨트롤 */}
                <div className="header-controls">
                    {/* 사용설명서 버튼은 UsageGuide 내에서 처리 */}
                    <button
                        id="theme-toggle"
                        className="icon-btn"
                        onClick={toggleTheme}
                        title={theme === 'light' ? t('theme.dark') : t('theme.light')}
                        aria-label={theme === 'light' ? '다크 모드' : '라이트 모드'}
                    >
                        {theme === 'light' ? '🌙' : '☀️'}
                    </button>

                    <button
                        id="lang-toggle"
                        className="lang-btn"
                        onClick={toggleLang}
                        title={i18n.language === 'ko' ? 'Switch to English' : '한국어로 전환'}
                    >
                        {i18n.language === 'ko' ? 'EN' : 'KR'}
                    </button>
                </div>
            </div>

            {/* 사용설명서 토글 */}
            <UsageGuide />
        </header>
    );
}
