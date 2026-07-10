// Integración con la fuente de datos externa planificada en el README:
// Open Food Facts (https://world.openfoodfacts.org), un catálogo abierto y
// gratuito de productos que no requiere API key. Se usa para autocompletar
// la ficha de un producto nuevo a partir de su código de barras (EAN).
//
// Nota técnica: el motor de búsqueda por texto de Open Food Facts
// (search.openfoodfacts.org) no envía cabecera Access-Control-Allow-Origin,
// por lo que el navegador bloquea la respuesta por CORS aunque el servidor
// responda 200 (verificado con curl vs. fetch en el navegador). El endpoint
// de producto por código de barras sí tiene CORS abierto (`*`), por eso la
// búsqueda se hace por EAN en vez de por nombre.
const URL_BASE = 'https://world.openfoodfacts.org/api/v2/product'
const CAMPOS = 'code,product_name,product_name_es,brands,categories_tags,image_front_small_url'

// Traduce categorías de Open Food Facts a las categorías propias del
// inventario. Si no hay coincidencia, se deja que el usuario elija.
function mapearCategoria(tagsCategorias = []) {
  const texto = tagsCategorias.join(' ').toLowerCase()
  if (texto.includes('beverage') || texto.includes('bebida')) return 'Bebidas'
  if (texto.includes('dairy') || texto.includes('lácte') || texto.includes('lactee')) return 'Lácteos'
  if (texto.includes('snack') || texto.includes('chip')) return 'Snacks'
  if (texto.includes('clean') || texto.includes('limpieza')) return 'Limpieza'
  if (texto.includes('bread') || texto.includes('bakery') || texto.includes('panader')) return 'Panadería'
  return null
}

// Busca un producto por su código de barras (EAN) en Open Food Facts.
// Devuelve `null` si no existe, o lanza un error legible si la consulta falla.
export async function buscarProductoPorCodigo(codigo) {
  let respuesta
  try {
    respuesta = await fetch(`${URL_BASE}/${encodeURIComponent(codigo)}.json?fields=${CAMPOS}`)
  } catch {
    throw new Error('No hay conexión con el catálogo externo. Revisa tu conexión a internet.')
  }

  if (!respuesta.ok) {
    throw new Error(`El catálogo externo respondió con un error (${respuesta.status}).`)
  }

  const datos = await respuesta.json()
  if (datos.status !== 1 || !datos.product) {
    return null
  }

  const p = datos.product
  const nombre = p.product_name_es || p.product_name
  if (!nombre) return null

  return {
    codigo: p.code,
    nombre: p.brands ? `${nombre} (${p.brands.split(',')[0].trim()})` : nombre,
    categoriaSugerida: mapearCategoria(p.categories_tags),
    imagen: p.image_front_small_url || null,
  }
}
