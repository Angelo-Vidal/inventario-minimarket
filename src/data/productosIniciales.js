// Datos semilla del inventario.
// En esta entrega viven en memoria. En la siguiente evaluación esta fuente
// será reemplazada por persistencia local y/o una API externa (ver README).

export const CATEGORIAS = [
  'Bebidas',
  'Lácteos',
  'Snacks',
  'Limpieza',
  'Panadería',
  'Abarrotes',
]

export const productosIniciales = [
  { id: 1, nombre: 'Agua mineral 500ml', categoria: 'Bebidas', precio: 690, stock: 48, stockMinimo: 12 },
  { id: 2, nombre: 'Bebida cola 1.5L', categoria: 'Bebidas', precio: 1690, stock: 20, stockMinimo: 8 },
  { id: 3, nombre: 'Leche entera 1L', categoria: 'Lácteos', precio: 1190, stock: 6, stockMinimo: 10 },
  { id: 4, nombre: 'Yogur natural 150g', categoria: 'Lácteos', precio: 590, stock: 30, stockMinimo: 12 },
  { id: 5, nombre: 'Papas fritas 200g', categoria: 'Snacks', precio: 1490, stock: 15, stockMinimo: 6 },
  { id: 6, nombre: 'Galletas surtidas', categoria: 'Snacks', precio: 990, stock: 4, stockMinimo: 8 },
  { id: 7, nombre: 'Detergente 1kg', categoria: 'Limpieza', precio: 3290, stock: 11, stockMinimo: 5 },
  { id: 8, nombre: 'Jabón en barra', categoria: 'Limpieza', precio: 790, stock: 25, stockMinimo: 10 },
  { id: 9, nombre: 'Pan de molde', categoria: 'Panadería', precio: 1890, stock: 9, stockMinimo: 6 },
  { id: 10, nombre: 'Arroz 1kg', categoria: 'Abarrotes', precio: 1290, stock: 40, stockMinimo: 15 },
  { id: 11, nombre: 'Fideos 400g', categoria: 'Abarrotes', precio: 890, stock: 3, stockMinimo: 10 },
  { id: 12, nombre: 'Aceite vegetal 1L', categoria: 'Abarrotes', precio: 2490, stock: 18, stockMinimo: 8 },
]
