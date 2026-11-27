import { openSource } from '../content';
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
      <Reveal as="p" className="opensource__lead" delay={80}>
        {openSource.intro}
      </Reveal>
      <ol className="steps">
        {openSource.steps.map((step, i) => (
          <Reveal as="li" key={step.title} className="steps__item" delay={140 + i * 80}>
            <span className="steps__n" aria-hidden="true">
              0{i + 1}
            </span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </Reveal>
        ))}
      </ol>
      <dl className="rows rows--stack opensource__rows">
        {openSource.lists.map((list, i) => (
          <Reveal key={list.group} className="rows__item rows__item--stack" delay={320 + i * 80}>
            <dt>{list.group}</dt>
            <dd>{list.items.join(' · ')}</dd>
          </Reveal>
        ))}
      </dl>
      <Reveal as="p" className="opensource__outcome" delay={480}>
        {openSource.outcome}
      </Reveal>
    </section>
  );
}
