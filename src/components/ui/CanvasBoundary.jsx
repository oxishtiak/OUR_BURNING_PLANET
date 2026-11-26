import { Component } from 'react'

/** Keeps a WebGL failure from taking down the whole page. */
export default class CanvasBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) {
      return (
        this.props.fallback ?? (
          <div className="media" style={{ display: 'grid', placeItems: 'center', minHeight: 300 }}>
            <p className="muted" style={{ fontSize: '0.85rem', padding: '1rem', textAlign: 'center' }}>
              3D view unavailable on this device. The data and story remain fully readable.
            </p>
          </div>
        )
      )
    }
    return this.props.children
  }
}
