// Acceso a localStorage aislado en un módulo propio, con manejo de errores.
// localStorage puede fallar (modo privado, cuota llena, JSON corrupto) y esas
// fallas no deben romper la aplicación: se registran y se sigue con un valor
// por defecto.

const CLAVE_INVENTARIO = 'inventario-minimarket:productos'

export function cargarProductos(porDefecto) {
  try {
    const crudo = localStorage.getItem(CLAVE_INVENTARIO)
    if (!crudo) return porDefecto
    const datos = JSON.parse(crudo)
    if (!Array.isArray(datos)) return porDefecto
    return datos
  } catch (error) {
    console.error('No se pudo leer el inventario guardado, se usan datos por defecto.', error)
    return porDefecto
  }
}

export function guardarProductos(productos) {
  try {
    localStorage.setItem(CLAVE_INVENTARIO, JSON.stringify(productos))
    return null
  } catch (error) {
    console.error('No se pudo guardar el inventario en este dispositivo.', error)
    return 'No se pudieron guardar los cambios en este dispositivo (almacenamiento lleno o no disponible).'
  }
}
