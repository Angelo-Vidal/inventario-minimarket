import { Component } from 'react'
import './ErrorBoundary.css'

// Los hooks no pueden capturar errores de renderizado; React exige una
// clase para esto. Envuelve la app y evita que un error inesperado deje
// una pantalla en blanco: se muestra un aviso y la opción de reintentar.
class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('Error inesperado en la aplicación:', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="error-boundary">
          <h2>Ocurrió un error inesperado</h2>
          <p>
            Algo falló al mostrar la aplicación. Puedes intentar recargar la
            página; el inventario guardado no se pierde.
          </p>
          <button
            className="btn btn--primario"
            onClick={() => this.setState({ error: null })}
          >
            Reintentar
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
