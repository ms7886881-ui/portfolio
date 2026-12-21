import { glavnoeizob, glavnoeizobtemn } from '../../../assets/image';
import lang from '../../../assets/lang';
import './home.css';

function Home({ isDark, locale }) {
    return (
        <section className="home" id="home" aria-label={lang.homeAria[locale]}>
            <img
                className="home__image"
                src={isDark ? glavnoeizobtemn : glavnoeizob}
                alt={lang.homeAlt[locale]}
            />
        </section>
    );
}

export default Home;