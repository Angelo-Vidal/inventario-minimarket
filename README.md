# 📦 Inventario — Minimarket El Trébol

SPA (Single Page Application) construida con **React + Vite** para la gestión de
inventario de un minimarket de barrio. El proyecto nació en la evaluación de
análisis y base técnica (React + Vite, componentes, estado, CRUD en memoria) y en
esta entrega evoluciona incorporando **persistencia local, integración con una
API externa por HTTP, validaciones y manejo de errores**, tal como se planificó
desde el inicio.

---

## 🧩 Cliente y problemática

- **Cliente (ficticio):** *Minimarket El Trébol*, un almacén de barrio atendido
  por sus dueños.
- **Contexto:** el negocio maneja alrededor de un centenar de productos de
  rotación frecuente (bebidas, lácteos, snacks, abarrotes, limpieza y
  panadería). El control de stock se lleva de forma manual, en un cuaderno.
- **Necesidad / problemática detectada:** el registro manual provoca quiebres de
  stock (productos agotados que no se reponen a tiempo) y compras mal
  planificadas. No hay visibilidad rápida de qué productos están por agotarse ni
  del valor total del inventario.
- **Objetivo de la solución:** ofrecer una aplicación web simple que permita
  **ver, registrar, actualizar y eliminar productos**, destacando de forma
  visual los que tienen **stock bajo o agotado**, para apoyar la reposición y la
  toma de decisiones de compra.

---

## 💡 Descripción de la solución

La aplicación es un panel de inventario de una sola página. Muestra los productos
en tarjetas, con un resumen superior de métricas clave (total de productos,
productos con stock bajo, agotados y valor total del inventario). El usuario
puede **buscar y filtrar** por nombre o categoría, **ajustar el stock** con un
clic, y **crear / editar / eliminar** productos mediante un formulario en modal.

El estado de stock se calcula automáticamente comparando el stock actual contra
un *stock mínimo* definido por producto, resaltando con colores los casos
críticos.

---

## ✅ Funcionalidades (visión CRUD)

| Acción | Estado |
|--------|--------|
| **Crear** producto (formulario con validación) | ✅ Implementado |
| **Consultar / listar** con búsqueda y filtro por categoría | ✅ Implementado |
| **Modificar** producto y ajustar stock (+/−) | ✅ Implementado |
| **Eliminar** producto | ✅ Implementado |
| Persistencia de datos (localStorage) | ✅ Implementado |
| Integración con API externa (Open Food Facts, por HTTP) | ✅ Implementado |
| Validaciones de formulario | ✅ Implementado |
| Manejo de errores | ✅ Implementado |

> El CRUD opera sobre el **estado de React** y cada cambio se guarda
> automáticamente en `localStorage`: al recargar la página, el inventario se
> restaura tal como quedó. Si el navegador no puede guardar (almacenamiento
> lleno o deshabilitado), la app avisa en pantalla en vez de fallar en
> silencio.

---

## 🔌 Integración con información externa

La aplicación se conecta a **Open Food Facts**
([openfoodfacts.org](https://openfoodfacts.org)), un catálogo de productos
abierto y gratuito, sin necesidad de API key.

- **Qué información obtiene:** al crear un producto nuevo, el formulario
  permite ingresar su **código de barras (EAN)**; la app consulta el catálogo
  y autocompleta nombre, categoría sugerida e imagen.
- **Por qué la aplicación requiere información externa:** registrar productos a
  mano es lento y propenso a errores. Con el código de barras, el dueño
  completa la ficha del producto casi automáticamente en vez de tipear todo.
- **Cómo aporta valor:** acelera la carga de productos, reduce errores de
  digitación y estandariza categorías con datos reales de un catálogo público.

**Detalle técnico (decisión de implementación):** Open Food Facts tiene dos
endpoints candidatos para buscar productos. El buscador por texto
(`search.openfoodfacts.org`) no envía la cabecera `Access-Control-Allow-Origin`,
así que el navegador bloquea la respuesta por **CORS** aunque el servidor
responda `200 OK` (se verificó comparando `curl` — que sí devuelve datos — con
`fetch` desde el navegador, que lanza `Failed to fetch`). El endpoint de
**producto por código de barras** (`world.openfoodfacts.org/api/v2/product/`)
sí incluye `Access-Control-Allow-Origin: *`, por lo que la búsqueda final se
implementó por código de barras en `src/utils/catalogoExterno.js`. Este ajuste
quedó registrado como decisión en [`docs/IA-evidencia.md`](docs/IA-evidencia.md).

> El acceso a datos externos está aislado en `src/utils/catalogoExterno.js`, y
> la persistencia local en `src/utils/storage.js` — el hook `useInventario` y
> los componentes no conocen los detalles de cada fuente.

---

## 🗂️ Estructura del proyecto

```
inventario-minimarket/
├── index.html
├── package.json
├── vite.config.js
├── docs/
│   └── IA-evidencia.md        # Evidencia del uso de IA (prompts y decisiones)
└── src/
    ├── main.jsx               # Punto de entrada de React (envuelve <App/> en ErrorBoundary)
    ├── App.jsx                # Componente raíz: orquesta estado y layout
    ├── App.css / index.css    # Estilos globales y tokens de diseño
    ├── data/
    │   └── productosIniciales.js   # Datos semilla + categorías
    ├── hooks/
    │   └── useInventario.js        # Estado + lógica CRUD + persistencia (custom hook)
    ├── utils/
    │   ├── formato.js               # Funciones puras (precio, estado de stock)
    │   ├── storage.js                # Lectura/escritura en localStorage con manejo de errores
    │   └── catalogoExterno.js        # Cliente HTTP de Open Food Facts (búsqueda por EAN)
    └── components/
        ├── Header/                 # Encabezado
        ├── ResumenInventario/      # Tarjetas de métricas (KPIs)
        ├── FiltroProductos/        # Búsqueda + filtro por categoría
        ├── ProductoList/           # Lista / grilla de productos
        ├── ProductoCard/           # Tarjeta de un producto
        ├── ProductoForm/           # Formulario crear / editar + buscador de catálogo externo
        ├── Modal/                  # Contenedor modal reutilizable
        └── ErrorBoundary/          # Captura errores de renderizado inesperados
```

**Separación de responsabilidades:**
- `components/` → interfaz (presentación), cada uno con su propio CSS.
- `hooks/` → estado y lógica de negocio (CRUD + persistencia).
- `utils/` → funciones puras y acceso a fuentes de datos (storage, API externa).
- `data/` → datos semilla usados solo la primera vez (sin nada guardado aún).

---

## ⚛️ Decisiones técnicas

- **Componentes reutilizables con JSX** y comunicación por **props** (por
  ejemplo, `ProductoCard` recibe el producto y los callbacks `onAjustar`,
  `onEditar`, `onEliminar`).
- **Manejo de estado con React Hooks:** `useState` para datos, filtros y control
  del modal; `useMemo` para el filtrado y las métricas derivadas; un **custom
  hook** (`useInventario`) que encapsula el CRUD.
- **Estado controlado** en formularios y filtros.
- **CSS modular plano** (un archivo por componente) y variables CSS como tokens
  de diseño.

---

## ✔️ Validaciones y manejo de errores

- **Formulario (`ProductoForm`):** nombre mínimo de 2 caracteres, **nombre
  duplicado** (no se permiten dos productos con el mismo nombre, comparación
  case-insensitive), categoría válida, precio numérico mayor que 0, stock y
  stock mínimo no negativos. Los errores se muestran junto al formulario sin
  perder lo ya escrito.
- **Persistencia (`utils/storage.js`):** lectura y escritura en `localStorage`
  envueltas en `try/catch`. Si el JSON guardado está corrupto se ignora y se
  usan los datos semilla; si el navegador no permite guardar (modo privado,
  cuota llena) se muestra un aviso en la parte superior de la app en vez de
  perder los cambios silenciosamente.
- **Catálogo externo (`utils/catalogoExterno.js`):** errores de red (sin
  conexión) y respuestas HTTP no exitosas se capturan y se traducen a un
  mensaje legible junto al buscador; un código de barras inexistente muestra
  "no se encontró" en vez de romper el formulario.
- **`ErrorBoundary`:** si ocurre un error de renderizado inesperado en
  cualquier parte de la app, se muestra una pantalla de aviso con opción de
  reintentar, en vez de una pantalla en blanco. El inventario ya guardado en
  `localStorage` no se pierde.

---

## 🎤 Presentación funcional (guion para la evaluación)

Puntos a demostrar y explicar en la defensa de esta entrega:

1. **Problemática:** quiebres de stock y falta de visibilidad por el registro
   manual en cuaderno — ver [Cliente y problemática](#-cliente-y-problemática).
2. **Solución:** recorrer la app en vivo — resumen de KPIs, filtro/búsqueda,
   crear un producto usando el buscador por código de barras, ajustar stock
   con +/−, editar y eliminar.
3. **Componentes React:** mostrar `src/components/` y cómo `App.jsx` compone
   `Header`, `ResumenInventario`, `FiltroProductos`, `ProductoList` →
   `ProductoCard`, `Modal` → `ProductoForm`, comunicados por props.
4. **Gestión de estado:** `useInventario` (custom hook, `useState` + CRUD),
   `useMemo` para filtrado/métricas derivadas, estado controlado en filtros y
   formulario.
5. **Git y GitHub:** mostrar el historial de ramas (`feature/…`) y los merges
   hacia `main` (`git log --oneline --graph`).
6. **Integración con información externa:** buscar un producto por código de
   barras en vivo y explicar la decisión técnica de usar el endpoint por EAN
   en vez del buscador por texto (problema de CORS, documentado arriba).
7. **Uso de Inteligencia Artificial:** mostrar
   [`docs/IA-evidencia.md`](docs/IA-evidencia.md) con los prompts, decisiones y
   ajustes de ambas entregas.
8. **Persistencia y manejo de errores:** recargar la página para mostrar que
   los datos persisten; mencionar los casos cubiertos (JSON corrupto, storage
   lleno, producto duplicado, código de barras inexistente, error de red).

---

## 🚀 Cómo ejecutar el proyecto

Requisitos: Node.js 18+ y npm.

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en modo desarrollo
npm run dev

# 3. (Opcional) Compilar para producción
npm run build
```

La app queda disponible en la URL que indica la consola (por defecto
`http://localhost:5173`).

---

## 🤖 Evidencia del uso de Inteligencia Artificial

Durante el desarrollo se utilizó IA como **apoyo** (no como reemplazo del trabajo
propio). La evidencia detallada —prompts utilizados, recomendaciones obtenidas,
ajustes realizados y decisiones tomadas— está documentada en:

➡️ [`docs/IA-evidencia.md`](docs/IA-evidencia.md)

---

## 📈 Explicación general del avance realizado

**Primera entrega (base técnica):**

1. **Análisis del problema** y definición del cliente, contexto, necesidad y
   objetivo.
2. **Base técnica** del proyecto: aplicación React + Vite que ejecuta
   correctamente, con estructura organizada y separación de responsabilidades.
3. **Componentes reutilizables** comunicados por props.
4. **Manejo de estado con hooks** para formularios, filtros e interacciones.
5. **Diseño funcional** que ya contemplaba las operaciones CRUD y la futura
   integración con una fuente de datos externa.
6. **Control de versiones con Git/GitHub** usando ramas por funcionalidad y
   merges hacia `main`.

**Esta entrega (evolución de la aplicación):**

7. **Persistencia local** del inventario en `localStorage`, con manejo de
   errores de lectura/escritura.
8. **Integración con Open Food Facts** por HTTP (búsqueda por código de
   barras), incluyendo la decisión técnica de cambiar de endpoint por un
   problema real de CORS.
9. **Validaciones adicionales** en el formulario (nombre duplicado, categoría
   válida) y **manejo de errores** en toda la app, incluyendo un
   `ErrorBoundary`.
10. **Uso continuo de Git/GitHub**: cada mejora se desarrolló en su propia
    rama (`feature/persistencia-local`, `feature/integracion-api`,
    `feature/validaciones-errores`, `feature/documentacion-ev4`) y se integró
    a `main` mediante merge, siguiendo el mismo flujo de la entrega anterior.
11. **Evidencia continua del uso de IA**, ampliada en
    [`docs/IA-evidencia.md`](docs/IA-evidencia.md).
