import './ProductoList.css'
import ProductoCard from '../ProductoCard/ProductoCard'

// Lista de productos. Recibe el arreglo ya filtrado y propaga los callbacks
// de acción hacia cada ProductoCard. Muestra un estado vacío si no hay datos.
function ProductoList({ productos, onAjustar, onEditar, onEliminar }) {
  if (productos.length === 0) {
    return (
      <p className="lista__vacio">
        No hay productos que coincidan con la búsqueda.
      </p>
    )
  }

  return (
    <div className="lista">
      {productos.map((producto) => (
        <ProductoCard
          key={producto.id}
          producto={producto}
          onAjustar={onAjustar}
          onEditar={onEditar}
          onEliminar={onEliminar}
        />
      ))}
    </div>
  )
}

export default ProductoList
