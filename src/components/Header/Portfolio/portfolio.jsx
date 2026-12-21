import {
    porshglavnoe,
    porsh911,
    porshabaut,
    porshfooter,
    todoglavnoe,
    todospisok,
    brutglavnoe,
    brutprodjects,
    brutabaut,
    brutzifri,
} from '../../../assets/image';
import lang from '../../../assets/lang';
import './portfolio.css';

const projectGroups = [
    {
        title: 'Porsche',
        url: 'https://ms7886881-ui.github.io/porsche-1930/',
        columns: [
            [
                { src: porshglavnoe, altKey: 'porshMainAlt' },
                { src: porshfooter, altKey: 'porshFooterAlt' },
            ],
            [
                { src: porsh911, altKey: 'porsh911Alt' },
                { src: porshabaut, altKey: 'porshAboutAlt' },
            ],
        ],
    },
    {
        title: 'Brutalism',
        url: 'https://ms7886881-ui.github.io/brutalism/',
        columns: [
            [
                { src: brutglavnoe, altKey: 'brutMainAlt' },
                { src: brutabaut, altKey: 'brutAboutAlt' },
            ],
            [
                { src: brutprodjects, altKey: 'brutProjectsAlt' },
                { src: brutzifri, altKey: 'brutStatsAlt' },
            ],
        ],
    },
    {
        title: 'ToDo',
        url: 'https://ms7886881-ui.github.io/ToDo/',
        className: 'portfolio__group--todo',
        columns: [
            [
                { src: todospisok, altKey: 'todoListAlt' },
            ],
            [
                { src: todoglavnoe, altKey: 'todoMainAlt' },
            ],
        ],
    },
];

function Portfolio({ locale }) {
    return (
        <section className="portfolio" id="portfolio">
            <h2 className="portfolio__title">{lang.portfolioTitle[locale]}</h2>
            <div className="portfolio__groups">
                {projectGroups.map((project) => (
                    <div
                        className={`portfolio__group ${project.className || ''}`}
                        key={project.title}
                    >
                        <h3 className="portfolio__name">
                            <a
                                className="portfolio__link"
                                href={project.url}
                                target="_blank"
                                rel="noreferrer"
                            >
                                {project.title}
                            </a>
                        </h3>
                        <div className="portfolio__list">
                            {project.columns.map((column, columnIndex) => (
                                <div className="portfolio__column" key={columnIndex}>
                                    {column.map((image) => (
                                        <figure className="portfolio__card" key={image.src}>
                                            <a
                                                className="portfolio__link"
                                                href={project.url}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                <img
                                                    className="portfolio__image"
                                                    src={image.src}
                                                    alt={lang[image.altKey][locale]}
                                                />
                                            </a>
                                        </figure>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Portfolio;