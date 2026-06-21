import { useState } from 'react'
import './ProductoForm.css'
import { CATEGORIAS } from '../../data/productosIniciales'

// Estado inicial de un formulario vacío (modo "crear").
const VACIO = {
  nombre: '',
  categoria: CATEGORIAS[0],
  precio: '',
  stock: '',
  stockMinimo: '',
}

// Formulario controlado para crear o editar un producto.
// - Si recibe `productoEditar`, precarga sus valores (modo edición).
// - Comunica el resultado al padre mediante `onGuardar` y `onCancelar`.
function ProductoForm({ productoEditar, onGuardar, onCancelar }) {
  const [form, setForm] = useState(() =>
    productoEditar
      ? {
          nombre: productoEditar.nombre,
          categoria: productoEditar.categoria,
          precio: String(productoEditar.precio),
          stock: String(productoEditar.stock),
          stockMinimo: String(productoEditar.stockMinimo),
        }
      : VACIO,
  )
  const [error, setError] = useState('')

  const editando = Boolean(productoEditar)

  const handleChange = (campo) => (e) => {
    setForm((prev) => ({ ...prev, [campo]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Validación básica de formulario (estado de error controlado).
    if (form.nombre.trim().length < 2) {
      setError('El nombre debe tener al menos 2 caracteres.')
      return
    }
    if (Number(form.precio) <= 0) {
      setError('El precio debe ser mayor que 0.')
      return
    }
    if (form.stock === '' || Number(form.stock) < 0) {
      setError('El stock no puede ser negativo.')
      return
    }

    onGuardar({
      nombre: form.nombre.trim(),
      categoria: form.categoria,
      precio: Number(form.precio),
      stock: Number(form.stock),
      stockMinimo: Number(form.stockMinimo) || 0,
    })
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2 className="form__titulo">
        {editando ? 'Editar producto' : 'Nuevo producto'}
      </h2>

      <label className="form__campo">
        <span>Nombre</span>
        <input value={form.nombre} onChange={handleChange('nombre')} autoFocus />
      </label>

      <label className="form__campo">
        <span>Categoría</span>
        <select value={form.categoria} onChange={handleChange('categoria')}>
          {CATEGORIAS.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </label>

      <div className="form__fila">
        <label className="form__campo">
          <span>Precio (CLP)</span>
          <input
            type="number"
            min="0"
            value={form.precio}
            onChange={handleChange('precio')}
          />
        </label>
        <label className="form__campo">
          <span>Stock</span>
          <input
            type="number"
            min="0"
            value={form.stock}
            onChange={handleChange('stock')}
          />
        </label>
        <label className="form__campo">
          <span>Stock mínimo</span>
          <input
            type="number"
            min="0"
            value={form.stockMinimo}
            onChange={handleChange('stockMinimo')}
          />
        </label>
      </div>

      {error && <p className="form__error">{error}</p>}

      <div className="form__acciones">
        <button type="button" className="btn btn--secundario" onClick={onCancelar}>
          Cancelar
        </button>
        <button type="submit" className="btn btn--primario">
          {editando ? 'Guardar cambios' : 'Agregar producto'}
        </button>
      </div>
    </form>
  )
}

export default ProductoForm
