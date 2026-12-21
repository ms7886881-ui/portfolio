import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import Nav from './components/Nav/nav';
import Home from './components/Header/Home/home';
import Aboutme from './components/Header/Aboutme/aboutme';
import Portfolio from './components/Header/Portfolio/portfolio';
import Footer from './components/Footer/footer';
import './css/main.css';

function App() {
    const [isDark, setIsDark] = useState(false);
    const [locale, setLocale] = useState(() => localStorage.getItem('portfolio-language') || 'ru');

    useEffect(() => {
        document.documentElement.lang = locale;
        localStorage.setItem('portfolio-language', locale);
    }, [locale]);

    return (
        <div className={`site${isDark ? ' site--dark' : ''}`} lang={locale}>
            <main className="page">
                <Nav
                    isDark={isDark}
                    locale={locale}
                    onToggleTheme={() => setIsDark((current) => !current)}
                    onToggleLanguage={() => setLocale((current) => (current === 'ru' ? 'en' : 'ru'))}
                />
                <Home isDark={isDark} locale={locale} />
                <Aboutme locale={locale} />
                <Portfolio locale={locale} />
            </main>
            <Footer locale={locale} />
        </div>
    );
}

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>,
);
