# 📦 Inventario — Minimarket El Trébol

SPA (Single Page Application) construida con **React + Vite** para la gestión de
inventario de un minimarket de barrio. Este repositorio corresponde a la primera
evaluación de la unidad: análisis del problema, planificación de la solución y
construcción de la base técnica del proyecto, pensada para crecer en las
siguientes entregas (persistencia, CRUD completo e integración con una API
externa).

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

## ✅ Funcionalidades propuestas (visión CRUD)

| Acción | Estado en esta entrega |
|--------|------------------------|
| **Crear** producto (formulario con validación) | ✅ Implementado (en memoria) |
| **Consultar / listar** con búsqueda y filtro por categoría | ✅ Implementado |
| **Modificar** producto y ajustar stock (+/−) | ✅ Implementado (en memoria) |
| **Eliminar** producto | ✅ Implementado (en memoria) |
| Persistencia de datos | ⏳ Próxima entrega |
| Integración con API externa | ⏳ Próxima entrega (ver más abajo) |

> En esta evaluación el CRUD opera sobre el **estado de React** (los datos se
> reinician al recargar). La estructura ya está preparada para conectar una
> fuente de datos persistente sin rehacer la interfaz.

---

## 🔌 Planificación de integración externa

En las siguientes entregas la aplicación se conectará a una **fuente de datos
externa**:

- **Qué información necesitaremos obtener:** catálogo de productos enriquecido
  (descripción, código de barras / EAN, categoría sugerida e incluso imagen) a
  partir de un servicio de catálogo de productos (por ejemplo, *Open Food Facts*,
  que es gratuito y abierto), y/o un backend propio (API REST) para persistir el
  inventario.
- **Por qué la aplicación requiere información externa:** registrar productos a
  mano es lento y propenso a errores. Consultando un catálogo externo por nombre
  o código de barras, el dueño completaría la ficha del producto casi
  automáticamente. Un backend propio, además, permitiría que el inventario sea
  persistente y compartido entre dispositivos.
- **Cómo aportará valor:** acelera la carga de productos, reduce errores de
  digitación, estandariza categorías y habilita la persistencia real de los
  datos del negocio.

> El diseño actual aísla el acceso a datos en el hook `useInventario` y en
> `src/data/`, justamente para que reemplazar la fuente por una API sea un cambio
> acotado.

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
    ├── main.jsx               # Punto de entrada de React
    ├── App.jsx                # Componente raíz: orquesta estado y layout
    ├── App.css / index.css    # Estilos globales y tokens de diseño
    ├── data/
    │   └── productosIniciales.js   # Datos semilla + categorías
    ├── hooks/
    │   └── useInventario.js        # Estado + lógica CRUD (custom hook)
    ├── utils/
    │   └── formato.js              # Funciones puras (precio, estado de stock)
    └── components/
        ├── Header/                 # Encabezado
        ├── ResumenInventario/      # Tarjetas de métricas (KPIs)
        ├── FiltroProductos/        # Búsqueda + filtro por categoría
        ├── ProductoList/           # Lista / grilla de productos
        ├── ProductoCard/           # Tarjeta de un producto
        ├── ProductoForm/           # Formulario crear / editar
        └── Modal/                  # Contenedor modal reutilizable
```

**Separación de responsabilidades:**
- `components/` → interfaz (presentación), cada uno con su propio CSS.
- `hooks/` → estado y lógica de negocio (CRUD).
- `utils/` → funciones puras reutilizables.
- `data/` → fuente de datos (a reemplazar por API).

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

En esta primera entrega se completó:

1. **Análisis del problema** y definición del cliente, contexto, necesidad y
   objetivo.
2. **Base técnica** del proyecto: aplicación React + Vite que ejecuta
   correctamente, con estructura organizada y separación de responsabilidades.
3. **Componentes reutilizables** comunicados por props.
4. **Manejo de estado con hooks** para formularios, filtros e interacciones.
5. **Diseño funcional** que ya contempla las operaciones CRUD y la futura
   integración con una fuente de datos externa.
6. **Control de versiones con Git/GitHub** usando ramas por funcionalidad y
   merges hacia `main`.

Las próximas entregas incorporarán persistencia de datos, el CRUD conectado a esa
persistencia y la integración con la API externa descrita.
