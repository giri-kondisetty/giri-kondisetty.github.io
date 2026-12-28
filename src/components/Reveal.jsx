import useInView from '../hooks/useInView';
import './Reveal.css';

const LONGEST_DELAY = 240;

export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, seen] = useInView(0.12);
  return (
    <Tag
      ref={ref}
      className={`reveal ${seen ? 'is-in' : ''} ${className}`}
      style={{ '--d': `${Math.min(delay, LONGEST_DELAY)}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
