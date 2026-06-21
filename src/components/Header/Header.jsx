import './Header.css'

// Encabezado de la aplicación. Componente de presentación: recibe el nombre
// del negocio por props y no maneja estado.
function Header({ negocio }) {
  return (
    <header className="header">
      <div className="header__marca">
        <span className="header__logo" aria-hidden="true">📦</span>
        <div>
          <h1 className="header__titulo">Inventario</h1>
          <p className="header__sub">{negocio}</p>
        </div>
      </div>
    </header>
  )
}

export default Header
