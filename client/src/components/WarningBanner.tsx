import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useThemeStore } from '../stores/themeStore';

interface Props {
    onDismiss?: () => void;
}

export default function WarningBanner({ onDismiss }: Props) {
    const { t } = useTranslation();
    const [visible, setVisible] = useState(true);
    const { theme } = useThemeStore();

    if (!visible) return null;

    return (
        <div
            className={`warning-banner ${theme === 'dark' ? 'dark' : ''}`}
            role="alert"
        >
            <span className="warning-icon">⚠️</span>
            <span className="warning-text">{t('warning.banner')}</span>
            <button
                className="warning-close"
                onClick={() => {
                    setVisible(false);
                    onDismiss?.();
                }}
                aria-label={t('warning.dismiss')}
            >
                ✕
            </button>
        </div>
    );
}
