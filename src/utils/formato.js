// Funciones puras reutilizables para formato y reglas de negocio del inventario.

// Formatea un número como precio en pesos chilenos (CLP).
export function formatearPrecio(valor) {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  }).format(valor)
}

// Determina el estado de stock de un producto según su stock mínimo.
// Devuelve una de: 'agotado' | 'bajo' | 'ok'
export function estadoStock(producto) {
  if (producto.stock <= 0) return 'agotado'
  if (producto.stock <= producto.stockMinimo) return 'bajo'
  return 'ok'
}

// Etiqueta legible para cada estado de stock.
export const ETIQUETA_ESTADO = {
  agotado: 'Agotado',
  bajo: 'Stock bajo',
  ok: 'Disponible',
}
