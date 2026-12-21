import './footer.css';
import lang from '../../assets/lang';

function Footer({ locale }) {
    return (
        <footer className="footer">
            <div className="footer__inner">
                <address className="footer__contacts">
                    <p className="footer__heading">{lang.footerHeading[locale]}</p>
                    <a href="https://t.me/Miyo177" target="_blank" rel="noreferrer">@Miyo177</a>
                    <a href="mailto:ms7886881@gmail.com">ms7886881@gmail.com</a>
                    <a href="https://github.com/ms7886881-ui" target="_blank" rel="noreferrer">
                        ms7886881-ui
                    </a>
                    <a href="tel:+998973063081">+998973063081</a>
                </address>
                <p className="footer__availability">{lang.availability[locale]}</p>
                <p className="footer__copyright">
                    {lang.footerName[locale]}
                    <span>2027</span>
                </p>
            </div>
        </footer>
    );
}

export default Footer;