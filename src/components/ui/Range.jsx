export default function Range({
  id,
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
  display,
  ariaLabel,
}) {
  return (
    <div>
      <div className="slider-row">
        <label className="slider-label" htmlFor={id}>
          {label}
        </label>
        <span className="slider-value mono">
          {display ?? value}
          {unit ? <small>{unit}</small> : null}
        </span>
      </div>
      <input
        id={id}
        className="range"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={ariaLabel ?? label}
        aria-valuetext={`${display ?? value} ${unit}`}
      />
    </div>
  )
}
