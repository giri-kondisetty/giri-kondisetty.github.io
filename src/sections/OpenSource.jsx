import { merged, mergedCount, openSource } from '../content';
import Heading from '../components/Heading';
import Reveal from '../components/Reveal';
import './OpenSource.css';
import './rows.css';

export default function OpenSource() {
  return (
    <section className="opensource chapter">
      <Heading>
        Security bugs in <em>open source.</em>
      </Heading>
      <div className="opensource__grid">
        <ol className="steps">
          {openSource.steps.map((step, i) => (
            <Reveal as="li" key={step.title} className="steps__item" delay={80 + i * 80}>
              <span className="steps__n" aria-hidden="true">
                0{i + 1}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <div className="merged">
          <div className="merged__head">
            <h3 className="mini">Merged upstream</h3>
            <p className="mini">
              {mergedCount} fixes in {merged.length} projects
            </p>
          </div>
          <ul className="rows">
            {merged.map((project, i) => (
              <Reveal as="li" key={project.repo} className="rows__item merged__item" delay={120 + i * 50}>
                <div className="merged__line">
                  <h4>{project.repo}</h4>
                  <p className="merged__links">
                    {project.fixes.map((fix) => (
                      <a key={fix.n} href={`https://github.com/${project.repo}/pull/${fix.n}`} target="_blank" rel="noopener" title={fix.title} aria-label={`${project.repo} pull request ${fix.n}: ${fix.title}`}>
                        #{fix.n}
                      </a>
                    ))}
                  </p>
                </div>
                <p className="rows__where">{project.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
