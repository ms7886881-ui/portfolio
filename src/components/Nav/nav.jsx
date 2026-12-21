import { globus, moon, sun } from '../../assets/image';
import lang from '../../assets/lang';
import './nav.css';

function Nav({ isDark, locale, onToggleTheme, onToggleLanguage }) {
    const links = [
        { href: '#home', label: lang.navHome[locale] },
        { href: '#about', label: lang.navAbout[locale] },
        { href: '#portfolio', label: lang.navWorks[locale] },
    ];

    return (
        <nav className="nav" aria-label={lang.navAria[locale]}>
            <ul className="nav__list">
                {links.map(({ href, label }) => (
                    <li className="nav__item" key={href}>
                        <a className="nav__link" href={href}>{label}</a>
                    </li>
                ))}
            </ul>
            <div className="nav__icons">
                <button
                    className="nav__language-toggle"
                    type="button"
                    onClick={onToggleLanguage}
                    aria-label={lang.switchLanguage[locale]}
                    title={lang.switchLanguage[locale]}
                >
                    <img className="nav__icon" src={globus} alt="" />
                </button>
                <button
                    className="nav__theme-toggle"
                    type="button"
                    onClick={onToggleTheme}
                    aria-label={isDark ? lang.themeLight[locale] : lang.themeDark[locale]}
                    aria-pressed={isDark}
                >
                    <img className="nav__icon" src={isDark ? moon : sun} alt="" />
                </button>
            </div>
        </nav>
    );
}

export default Nav;