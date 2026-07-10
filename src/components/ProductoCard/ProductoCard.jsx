import './ProductoCard.css'
import { formatearPrecio, estadoStock, ETIQUETA_ESTADO } from '../../utils/formato'

// Tarjeta de un producto. Reutilizable: recibe el producto y los callbacks de
// acción por props (comunicación hijo -> padre).
function ProductoCard({ producto, onAjustar, onEditar, onEliminar }) {
  const estado = estadoStock(producto)

  return (
    <article className="producto">
      <div className="producto__cabecera">
        {producto.imagenUrl && (
          <img className="producto__imagen" src={producto.imagenUrl} alt="" />
        )}
        <h3 className="producto__nombre">{producto.nombre}</h3>
        <span className={`badge badge--${estado}`}>{ETIQUETA_ESTADO[estado]}</span>
      </div>

      <p className="producto__categoria">{producto.categoria}</p>

      <div className="producto__datos">
        <span className="producto__precio">{formatearPrecio(producto.precio)}</span>
        <span className="producto__stock">
          Stock: <strong>{producto.stock}</strong> (mín. {producto.stockMinimo})
        </span>
      </div>

      <div className="producto__acciones">
        <button
          className="btn btn--icono"
          onClick={() => onAjustar(producto.id, -1)}
          aria-label="Restar una unidad"
        >
          −
        </button>
        <button
          className="btn btn--icono"
          onClick={() => onAjustar(producto.id, 1)}
          aria-label="Sumar una unidad"
        >
          +
        </button>
        <button className="btn btn--secundario" onClick={() => onEditar(producto)}>
          Editar
        </button>
        <button className="btn btn--peligro" onClick={() => onEliminar(producto.id)}>
          Eliminar
        </button>
      </div>
    </article>
  )
}

export default ProductoCard
