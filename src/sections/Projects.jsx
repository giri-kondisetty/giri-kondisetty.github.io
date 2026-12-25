import { product } from '../content';
import Arrow from '../components/Arrow';
import Film from '../components/Film';
import Heading from '../components/Heading';
import Reveal from '../components/Reveal';
import './Projects.css';

export default function Projects({ theme, reduced }) {
  return (
    <section className="projects chapter">
      <Heading>
        Projects I build <em>outside work.</em>
      </Heading>
      <div className="projects__grid">
        <Reveal className="projects__copy" delay={80}>
          <p className="kind">{product.kind}</p>
          <h3>{product.title}</h3>
          <p className="projects__text">{product.text}</p>
          <a className="btn btn--ghost btn--sm" href={product.site} target="_blank" rel="noopener" aria-label={`Visit site: ${product.title}`}>
            Visit site
            <Arrow />
          </a>
        </Reveal>
        <Reveal as="figure" className="projects__film" delay={160}>
          <Film name={product.film} theme={theme} reduced={reduced} label={product.filmLabel} />
          <figcaption>{product.caption}</figcaption>
        </Reveal>
      </div>
    </section>
  );
}
