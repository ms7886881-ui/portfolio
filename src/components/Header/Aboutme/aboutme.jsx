import { myimg } from '../../../assets/image';
import lang from '../../../assets/lang';
import './aboutme.css';

function ContactIcon({ type }) {
    if (type === 'telegram') {
        return (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21.5 3.2 18.2 20c-.2 1.1-.9 1.4-1.8.9l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.4-.1-.6-.6-.2L5.4 13.6l-4.9-1.5c-1.1-.3-1.1-1.1.2-1.6L20 2.2c.9-.3 1.7.2 1.5 1Z" />
            </svg>
        );
    }

    if (type === 'email') {
        return (
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
            </svg>
        );
    }

    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.85c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.3c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
        </svg>
    );
}

function Skill({ label }) {
    return (
        <span className="about__skill" aria-label={label}>
            {label === 'JS' && <span className="about__skill-mark">JS</span>}
            {label === 'HTML' && <span className="about__skill-mark about__skill-mark--html">HTML</span>}
            {label === 'React' && <span className="about__skill-mark about__skill-mark--react">⚛</span>}
            {label === 'CSS' && <span className="about__skill-mark about__skill-mark--css">CSS</span>}
        </span>
    );
}

function Aboutme({ locale }) {
    return (
        <section className="about" id="about">
            <div className="about__content">
                <h2 className="about__title">{lang.aboutTitle[locale]}</h2>
                <p className="about__description">{lang.aboutDescription[locale]}</p>

                <div className="about__details">
                    <div className="about__skills">
                        <h3 className="about__subtitle">{lang.skillsTitle[locale]}</h3>
                        <p className="about__tech">JavaScript, HTML, React, CSS</p>
                        <div className="about__skill-list">
                            <Skill label="JS" />
                            <Skill label="HTML" />
                            <Skill label="React" />
                            <Skill label="CSS" />
                        </div>
                    </div>

                    <address className="about__contacts">
                        <h3 className="about__subtitle">{lang.contactsTitle[locale]}</h3>
                        <a className="about__contact" href="https://t.me/Miyo177" target="_blank" rel="noreferrer">
                            <span className="about__contact-icon"><ContactIcon type="telegram" /></span>
                            @Miyo177
                        </a>
                        <a className="about__contact" href="mailto:ms7886881@gmail.com">
                            <span className="about__contact-icon"><ContactIcon type="email" /></span>
                            ms7886881@gmail.com
                        </a>
                        <a className="about__contact" href="https://github.com/ms7886881-ui" target="_blank" rel="noreferrer">
                            <span className="about__contact-icon"><ContactIcon type="github" /></span>
                            ms7886881-ui
                        </a>
                    </address>
                </div>
            </div>

            <img className="about__photo" src={myimg} alt={lang.photoAlt[locale]} />
        </section>
    );
}

export default Aboutme;