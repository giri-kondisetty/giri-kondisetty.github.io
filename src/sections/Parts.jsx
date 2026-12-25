import { parts } from '../content';
import Arrow from '../components/Arrow';
import Heading from '../components/Heading';
import Reveal from '../components/Reveal';
import './Parts.css';

function Visual({ part, theme }) {
  if (part.logos) {
    return (
      <div className="part__visual part__logos" role="img" aria-label={`Some of the platforms: ${part.logos.map((logo) => logo.name).join(', ')}.`}>
        {part.logos.map((logo) => (
          <span key={logo.file}>
            <img src={`work/logos/${logo.file}.svg`} alt="" width="28" height="28" loading="lazy" />
          </span>
        ))}
      </div>
    );
  }
  if (part.picture) {
    return (
      <div className="part__visual part__picture">
        <img src={`work/${part.picture}-${theme}.png`} alt={part.pictureLabel} width="1316" height="630" loading="lazy" />
      </div>
    );
  }
  return (
    <dl className="part__visual part__proof" aria-hidden="true">
      {part.proof.map((row) => (
        <div key={row.name}>
          <dt>{row.name}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function Parts({ theme }) {
  return (
    <section className="parts chapter">
      <Heading>
        What Jarvis is <em>built from.</em>
      </Heading>
      <ul className="parts__list">
        {parts.map((part, i) => (
          <Reveal as="li" key={part.id} className="part" delay={i * 80}>
            <Visual part={part} theme={theme} />
            <p className="kind">{part.kind}</p>
            <h3>{part.title}</h3>
            <p className="part__text">{part.text}</p>
            {part.site && (
              <a className="btn btn--ghost btn--sm" href={part.site} target="_blank" rel="noopener" aria-label={`Visit site: ${part.title}`}>
                Visit site
                <Arrow />
              </a>
            )}
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
