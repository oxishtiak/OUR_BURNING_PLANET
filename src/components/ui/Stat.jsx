import CountUp from 'react-countup'

export function Stat({ value, decimals = 0, suffix = '', label, meta, duration = 2.4 }) {
  return (
    <div className="stat">
      <div className="stat__value">
        <CountUp
          end={value}
          decimals={decimals}
          duration={duration}
          separator=","
          enableScrollSpy
          scrollSpyOnce
        />
        {suffix ? <em>{suffix}</em> : null}
      </div>
      <div className="stat__label">{label}</div>
      {meta ? <div className="stat__meta">{meta}</div> : null}
    </div>
  )
}

export function StaticStat({ value, unit, label, meta }) {
  return (
    <div className="stat">
      <div className="stat__value">
        {value}
        {unit ? <em>{unit}</em> : null}
      </div>
      <div className="stat__label">{label}</div>
      {meta ? <div className="stat__meta">{meta}</div> : null}
    </div>
  )
}
