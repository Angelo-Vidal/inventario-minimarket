import { useState } from 'react'
import './ProductoForm.css'
import { CATEGORIAS } from '../../data/productosIniciales'
import { buscarProductoPorCodigo } from '../../utils/catalogoExterno'

// Estado inicial de un formulario vacío (modo "crear").
const VACIO = {
  nombre: '',
  categoria: CATEGORIAS[0],
  precio: '',
  stock: '',
  stockMinimo: '',
  imagenUrl: '',
}

// Formulario controlado para crear o editar un producto.
// - Si recibe `productoEditar`, precarga sus valores (modo edición).
// - Comunica el resultado al padre mediante `onGuardar` y `onCancelar`.
function ProductoForm({ productoEditar, productos, onGuardar, onCancelar }) {
  const [form, setForm] = useState(() =>
    productoEditar
      ? {
          nombre: productoEditar.nombre,
          categoria: productoEditar.categoria,
          precio: String(productoEditar.precio),
          stock: String(productoEditar.stock),
          stockMinimo: String(productoEditar.stockMinimo),
          imagenUrl: productoEditar.imagenUrl || '',
        }
      : VACIO,
  )
  const [error, setError] = useState('')

  // Estado de la búsqueda en el catálogo externo (Open Food Facts, por
  // código de barras / EAN).
  const [codigoBarras, setCodigoBarras] = useState('')
  const [resultado, setResultado] = useState(null)
  const [buscando, setBuscando] = useState(false)
  const [errorBusqueda, setErrorBusqueda] = useState('')

  const editando = Boolean(productoEditar)

  const handleChange = (campo) => (e) => {
    setForm((prev) => ({ ...prev, [campo]: e.target.value }))
  }

  // Consulta el catálogo externo por código de barras y muestra el
  // resultado para autocompletar el formulario (integración con
  // información externa mediante una solicitud HTTP real).
  const handleBuscarCatalogo = async () => {
    if (!codigoBarras.trim()) return
    setBuscando(true)
    setErrorBusqueda('')
    setResultado(null)
    try {
      const encontrado = await buscarProductoPorCodigo(codigoBarras.trim())
      if (!encontrado) {
        setErrorBusqueda('No se encontró ningún producto con ese código de barras.')
        return
      }
      setResultado(encontrado)
    } catch (err) {
      setErrorBusqueda(err.message)
    } finally {
      setBuscando(false)
    }
  }

  const aplicarResultado = () => {
    if (!resultado) return
    setForm((prev) => ({
      ...prev,
      nombre: resultado.nombre,
      categoria: resultado.categoriaSugerida || prev.categoria,
      imagenUrl: resultado.imagen || prev.imagenUrl,
    }))
    setResultado(null)
    setCodigoBarras('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Validación básica de formulario (estado de error controlado).
    if (form.nombre.trim().length < 2) {
      setError('El nombre debe tener al menos 2 caracteres.')
      return
    }
    const nombreDuplicado = productos?.some(
      (p) =>
        p.id !== productoEditar?.id &&
        p.nombre.trim().toLowerCase() === form.nombre.trim().toLowerCase(),
    )
    if (nombreDuplicado) {
      setError('Ya existe un producto con ese nombre.')
      return
    }
    if (!CATEGORIAS.includes(form.categoria)) {
      setError('Selecciona una categoría válida.')
      return
    }
    if (form.precio === '' || Number.isNaN(Number(form.precio)) || Number(form.precio) <= 0) {
      setError('El precio debe ser un número mayor que 0.')
      return
    }
    if (form.stock === '' || Number.isNaN(Number(form.stock)) || Number(form.stock) < 0) {
      setError('El stock no puede ser negativo.')
      return
    }
    if (form.stockMinimo !== '' && Number(form.stockMinimo) < 0) {
      setError('El stock mínimo no puede ser negativo.')
      return
    }

    onGuardar({
      nombre: form.nombre.trim(),
      categoria: form.categoria,
      precio: Number(form.precio),
      stock: Number(form.stock),
      stockMinimo: Number(form.stockMinimo) || 0,
      imagenUrl: form.imagenUrl || '',
    })
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2 className="form__titulo">
        {editando ? 'Editar producto' : 'Nuevo producto'}
      </h2>

      {!editando && (
        <div className="form__catalogo">
          <span className="form__catalogo-titulo">
            Buscar en catálogo externo por código de barras (Open Food Facts)
          </span>
          <div className="form__catalogo-buscador">
            <input
              type="text"
              inputMode="numeric"
              placeholder="Ej: 7802910005150"
              value={codigoBarras}
              onChange={(e) => setCodigoBarras(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  handleBuscarCatalogo()
                }
              }}
            />
            <button
              type="button"
              className="btn btn--secundario"
              onClick={handleBuscarCatalogo}
              disabled={buscando || !codigoBarras.trim()}
            >
              {buscando ? 'Buscando…' : 'Buscar'}
            </button>
          </div>

          {errorBusqueda && <p className="form__error">{errorBusqueda}</p>}

          {resultado && (
            <button type="button" className="form__catalogo-resultado" onClick={aplicarResultado}>
              {resultado.imagen && <img src={resultado.imagen} alt="" />}
              <span>{resultado.nombre}</span>
              <span className="form__catalogo-usar">Usar este producto →</span>
            </button>
          )}
        </div>
      )}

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
