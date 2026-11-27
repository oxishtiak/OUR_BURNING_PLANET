import Reveal from './Reveal.jsx'

export default function SectionShell({
  id,
  index,
  kicker,
  title,
  message,
  theme = 'space',
  children,
  className = '',
  source,
  full = false,
  titleClassName = '',
  head = true,
  mobile = false,
}) {
  return (
    <section
      id={id}
      data-section
      data-index={index}
      data-theme={theme}
      className={`section ${full ? 'section--full' : ''} ${mobile ? 'section--mobile' : ''} ${className}`}
      aria-labelledby={title ? `${id}-title` : undefined}
    >
      <div className="section__inner">
        {head && (
          <header className="section-head">
            <div>
              {kicker && (
                <Reveal>
                  <p className="kicker">{kicker}</p>
                </Reveal>
              )}
              {title && (
                <Reveal delay={0.06}>
                  <h2 id={`${id}-title`} className={`section-title ${titleClassName}`}>
                    {title}
                  </h2>
                </Reveal>
              )}
            </div>
            {message && (
              <Reveal delay={0.12}>
                <p className="lead">{message}</p>
              </Reveal>
            )}
          </header>
        )}
        {children}
        {source && (
          <Reveal>
            <p className="source">
              <strong>Source</strong>
              <span>{source}</span>
            </p>
          </Reveal>
        )}
      </div>
    </section>
  )
}
