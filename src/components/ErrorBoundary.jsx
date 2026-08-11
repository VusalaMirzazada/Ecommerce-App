import { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error Boundary tutdu:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: "20px", border: "1px solid red" }}>
          <h2>Bir xəta baş verdi</h2>
          <p>Bu hissədə problem yarandı,amma tətbiqin qalan hissəsi işləyir.</p>
          <button onClick={() => this.setState({ hasError: false })}>
            Yenidən cəhd et
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;