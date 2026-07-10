import { useMemo, useState } from 'react'
import './App.css'
import Header from './components/Header/Header'
import ResumenInventario from './components/ResumenInventario/ResumenInventario'
import FiltroProductos from './components/FiltroProductos/FiltroProductos'
import ProductoList from './components/ProductoList/ProductoList'
import ProductoForm from './components/ProductoForm/ProductoForm'
import Modal from './components/Modal/Modal'
import { useInventario } from './hooks/useInventario'

function App() {
  // Estado del inventario y operaciones CRUD (custom hook).
  const {
    productos,
    resumen,
    errorGuardado,
    agregarProducto,
    actualizarProducto,
    ajustarStock,
    eliminarProducto,
  } = useInventario()

  // Estado de los filtros (búsqueda por texto y por categoría).
  const [texto, setTexto] = useState('')
  const [categoria, setCategoria] = useState('todas')

  // Estado de la interfaz: modal abierto y producto en edición.
  const [modalAbierto, setModalAbierto] = useState(false)
  const [productoEditar, setProductoEditar] = useState(null)

  // Filtrado derivado: se recalcula solo cuando cambian datos o filtros.
  const productosFiltrados = useMemo(() => {
    return productos.filter((p) => {
      const coincideTexto = p.nombre
        .toLowerCase()
        .includes(texto.trim().toLowerCase())
      const coincideCategoria =
        categoria === 'todas' || p.categoria === categoria
      return coincideTexto && coincideCategoria
    })
  }, [productos, texto, categoria])

  const abrirCrear = () => {
    setProductoEditar(null)
    setModalAbierto(true)
  }

  const abrirEditar = (producto) => {
    setProductoEditar(producto)
    setModalAbierto(true)
  }

  const cerrarModal = () => {
    setModalAbierto(false)
    setProductoEditar(null)
  }

  // Decide entre crear o actualizar según el modo del formulario.
  const guardar = (datos) => {
    if (productoEditar) {
      actualizarProducto(productoEditar.id, datos)
    } else {
      agregarProducto(datos)
    }
    cerrarModal()
  }

  return (
    <div className="app">
      <Header negocio="Minimarket El Trébol" />

      {errorGuardado && (
        <p className="app__aviso app__aviso--error" role="alert">
          ⚠️ {errorGuardado}
        </p>
      )}

      <ResumenInventario resumen={resumen} />

      <div className="app__barra">
        <FiltroProductos
          texto={texto}
          categoria={categoria}
          onTextoChange={setTexto}
          onCategoriaChange={setCategoria}
        />
        <button className="btn btn--primario" onClick={abrirCrear}>
          + Nuevo producto
        </button>
      </div>

      <ProductoList
        productos={productosFiltrados}
        onAjustar={ajustarStock}
        onEditar={abrirEditar}
        onEliminar={eliminarProducto}
      />

      {modalAbierto && (
        <Modal onCerrar={cerrarModal}>
          <ProductoForm
            productoEditar={productoEditar}
            productos={productos}
            onGuardar={guardar}
            onCancelar={cerrarModal}
          />
        </Modal>
      )}
    </div>
  )
}

export default App
