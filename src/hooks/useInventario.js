import { useEffect, useMemo, useState } from 'react'
import { productosIniciales } from '../data/productosIniciales'
import { estadoStock } from '../utils/formato'
import { cargarProductos, guardarProductos } from '../utils/storage'

// Custom hook que centraliza el estado del inventario y la lógica CRUD.
// Mantener esto fuera de los componentes permite reemplazar más adelante la
// fuente de datos (localStorage o API externa) sin tocar la interfaz.
export function useInventario() {
  // Persistencia local: el estado inicial se hidrata desde localStorage (o
  // los datos semilla si es la primera vez / no hay datos válidos guardados).
  const [productos, setProductos] = useState(() => cargarProductos(productosIniciales))
  const [errorGuardado, setErrorGuardado] = useState(null)

  // Cada cambio en el inventario se persiste automáticamente.
  useEffect(() => {
    const error = guardarProductos(productos)
    setErrorGuardado(error)
  }, [productos])

  // CREAR: agrega un producto nuevo generando un id incremental.
  const agregarProducto = (datos) => {
    setProductos((prev) => {
      const nuevoId = prev.length ? Math.max(...prev.map((p) => p.id)) + 1 : 1
      return [...prev, { id: nuevoId, ...datos }]
    })
  }

  // ACTUALIZAR: reemplaza los campos editados de un producto existente.
  const actualizarProducto = (id, cambios) => {
    setProductos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...cambios } : p)),
    )
  }

  // ACTUALIZAR (atajo): suma o resta unidades de stock sin bajar de 0.
  const ajustarStock = (id, delta) => {
    setProductos((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p,
      ),
    )
  }

  // ELIMINAR: quita un producto del inventario.
  const eliminarProducto = (id) => {
    setProductos((prev) => prev.filter((p) => p.id !== id))
  }

  // Métricas derivadas para el panel de resumen.
  const resumen = useMemo(() => {
    const total = productos.length
    const bajos = productos.filter((p) => estadoStock(p) === 'bajo').length
    const agotados = productos.filter((p) => estadoStock(p) === 'agotado').length
    const valorTotal = productos.reduce((acc, p) => acc + p.precio * p.stock, 0)
    return { total, bajos, agotados, valorTotal }
  }, [productos])

  return {
    productos,
    resumen,
    errorGuardado,
    agregarProducto,
    actualizarProducto,
    ajustarStock,
    eliminarProducto,
  }
}
