import './FiltroProductos.css'
import { CATEGORIAS } from '../../data/productosIniciales'

// Barra de filtros. Componente controlado: el estado vive en el padre y se
// recibe/actualiza por props (texto, categoria, onTextoChange, onCategoriaChange).
function FiltroProductos({
  texto,
  categoria,
  onTextoChange,
  onCategoriaChange,
}) {
  return (
    <div className="filtro">
      <input
        type="search"
        className="filtro__input"
        placeholder="Buscar producto…"
        value={texto}
        onChange={(e) => onTextoChange(e.target.value)}
        aria-label="Buscar producto por nombre"
      />
      <select
        className="filtro__select"
        value={categoria}
        onChange={(e) => onCategoriaChange(e.target.value)}
        aria-label="Filtrar por categoría"
      >
        <option value="todas">Todas las categorías</option>
        {CATEGORIAS.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    </div>
  )
}

export default FiltroProductos
