export default function SourceLine({ children }) {
  return (
    <p className="source">
      <strong>Source</strong>
      <span>{children}</span>
    </p>
  )
}
