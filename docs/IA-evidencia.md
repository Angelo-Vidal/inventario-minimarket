# 🤖 Evidencia del uso de Inteligencia Artificial

Este documento registra cómo se utilizó la IA como **apoyo** durante el
desarrollo de la base del proyecto: los prompts utilizados, las recomendaciones
obtenidas, los ajustes realizados por el estudiante y las decisiones tomadas a
partir de las sugerencias. La IA se usó como herramienta de aprendizaje y
aceleración, revisando y adaptando todo lo propuesto.

---

## 1. Definición del problema y elección del tema

**Prompt utilizado:**
> "Necesito una idea de SPA con React + Vite para un trabajo. Debe servir para un
> cliente real o ficticio y poder crecer después con CRUD y conexión a una API
> externa. Dame opciones que no haya que rehacer en las próximas entregas."

**Recomendación obtenida:** la IA propuso varias ideas (recetario, biblioteca
personal, gestor de tareas, inventario de tienda) explicando para cada una cómo
encajaría el CRUD y qué API externa podría usarse.

**Decisión tomada:** se eligió un **inventario para un minimarket** porque el CRUD
es natural (productos) y existe una API externa real y gratuita (catálogo de
productos / código de barras) que aporta valor claro.

---

## 2. Estructura del proyecto y separación de responsabilidades

**Prompt utilizado:**
> "¿Cómo organizo las carpetas de un proyecto React + Vite para que sea modular y
> fácil de mantener, separando componentes, lógica de estado y datos?"

**Recomendación obtenida:** separar en `components/` (con un archivo por
componente y su CSS), `hooks/` para la lógica de estado, `utils/` para funciones
puras y `data/` para la fuente de datos.

**Ajuste realizado:** se adoptó la estructura, pero se decidió agrupar cada
componente en su **propia carpeta junto a su `.css`** (por ejemplo
`components/ProductoCard/ProductoCard.jsx` + `ProductoCard.css`) para mantener
cada pieza autocontenida.

---

## 3. Manejo de estado con Hooks

**Prompt utilizado:**
> "Quiero manejar el inventario con React Hooks y que las operaciones de
> crear/editar/eliminar estén separadas de la interfaz. ¿Conviene un custom
> hook?"

**Recomendación obtenida:** crear un custom hook `useInventario` que exponga el
arreglo de productos y las funciones `agregar`, `actualizar`, `eliminar`, usando
actualizaciones inmutables del estado.

**Ajuste realizado / decisión:** se implementó el hook y, además, se agregaron
`ajustarStock` (sumar/restar unidades rápido) y un `resumen` calculado con
`useMemo` para las métricas (productos con stock bajo, agotados y valor total),
evitando recalcular en cada render.

---

## 4. Filtrado y formularios controlados

**Prompt utilizado:**
> "¿Cuál es la forma recomendada de hacer un buscador + filtro por categoría y un
> formulario controlado en React?"

**Recomendación obtenida:** mantener el estado de los filtros y del formulario
con `useState` en el componente padre, pasar valores y manejadores por props
(componentes controlados), y derivar la lista filtrada con `useMemo`.

**Ajuste realizado:** se aplicó el patrón controlado y se añadió **validación
propia** en el formulario (nombre mínimo, precio mayor que 0, stock no negativo),
con un mensaje de error gestionado por estado.

---

## 5. Estilos

**Prompt utilizado:**
> "Quiero estilos limpios sin librerías externas. ¿Cómo mantengo consistencia de
> colores y espaciados?"

**Recomendación obtenida:** usar **variables CSS** (custom properties) en
`:root` como tokens de diseño y un archivo CSS por componente.

**Decisión tomada:** se definió una paleta con variables (`--color-fondo`,
`--color-acento`, etc.) y clases de botón reutilizables (`.btn`, `.btn--primario`…)
en los estilos globales.

---

## 6. Planificación de la integración externa

**Prompt utilizado:**
> "Para un inventario de minimarket, ¿qué API externa gratuita tendría sentido y
> qué valor aportaría?"

**Recomendación obtenida:** usar un catálogo abierto de productos (como *Open Food
Facts*) para autocompletar la ficha del producto a partir de su nombre o código
de barras, y/o un backend propio para persistencia.

**Decisión tomada:** se documentó esta integración como trabajo de la próxima
entrega y se aisló el acceso a datos en `useInventario` y `src/data/` para que el
reemplazo de la fuente sea acotado.

---

## Reflexión (primera entrega)

La IA fue útil para **acelerar decisiones de arquitectura** y recordar buenas
prácticas (inmutabilidad del estado, componentes controlados, separación de
responsabilidades). Todas las sugerencias fueron **revisadas, adaptadas y
verificadas** ejecutando el proyecto; varias se modificaron (carpetas por
componente, validaciones propias, métricas con `useMemo`, `ajustarStock`) según
las necesidades reales del caso.

---

# Segunda etapa: evolución de la aplicación

Continuación del uso de IA como apoyo, ahora para incorporar persistencia,
integración externa, validaciones y manejo de errores.

## 7. Persistencia local

**Prompt utilizado:**
> "Quiero que el inventario se guarde en el navegador con localStorage, sin
> romper la app si el JSON guardado está corrupto o si el navegador no permite
> guardar (modo privado, cuota llena). ¿Cómo lo estructuro en React?"

**Recomendación obtenida:** aislar el acceso a `localStorage` en un módulo
propio (no mezclarlo con el hook de estado) con `try/catch` tanto en la lectura
como en la escritura, devolviendo un valor por defecto ante cualquier fallo.

**Ajuste realizado / decisión:** se creó `src/utils/storage.js` con
`cargarProductos` y `guardarProductos`. En `useInventario`, la persistencia se
integró directamente en cada acción CRUD (`guardarYActualizar`) en vez de un
`useEffect`, porque `eslint-plugin-react-hooks` marcó como error llamar
`setState` de forma síncrona dentro de un efecto (`set-state-in-effect`); la
IA explicó la regla y se aplicó la alternativa recomendada por la documentación
de React (sincronizar el estado en el mismo evento que lo origina).

## 8. Integración con Open Food Facts (y el problema de CORS)

**Prompt utilizado:**
> "Voy a consultar la API de Open Food Facts desde el navegador para buscar
> productos por nombre y autocompletar el formulario. Dame la URL correcta y
> cómo manejar errores de red."

**Recomendación obtenida:** usar el buscador por texto de Open Food Facts y
envolver el `fetch` en `try/catch`, separando errores de red (sin conexión) de
respuestas HTTP no exitosas.

**Problema encontrado y ajuste realizado:** al probar la búsqueda en el
navegador (no solo por `curl`), el `fetch` fallaba con `Failed to fetch` pese a
que la misma URL respondía `200 OK` por `curl`. Se investigó comparando las
cabeceras de respuesta (`curl -D -`) y se confirmó que el buscador por texto
(`search.openfoodfacts.org`) **no envía `Access-Control-Allow-Origin`**, así
que el navegador bloquea la respuesta por política CORS. El endpoint de
**producto por código de barras** (`world.openfoodfacts.org/api/v2/product/`)
sí tiene `Access-Control-Allow-Origin: *`. Se decidió **rediseñar la búsqueda
por código de barras (EAN)** en vez de por nombre — la IA propuso esta
alternativa y ayudó a adaptar la interfaz (un campo de código + un resultado
en vez de una lista). La integración se probó de extremo a extremo con un
navegador real (código `7802910005150` → "leche (Lonco Leche)" con imagen),
confirmando que la respuesta se autocompleta correctamente en el formulario.

**Decisión tomada:** documentar este hallazgo en el README para que quede
explícito que la elección de endpoint fue una decisión técnica informada, no
un detalle menor.

## 9. Validaciones adicionales y manejo de errores

**Prompt utilizado:**
> "Además de las validaciones que ya tenía (nombre mínimo, precio > 0, stock no
> negativo), ¿qué otras validaciones y manejo de errores esperaría un profesor
> en una evaluación de React con CRUD y API externa?"

**Recomendación obtenida:** validar duplicados de datos únicos (nombre de
producto), validar que los valores seleccionados en un `select` sigan siendo
válidos, y agregar un `ErrorBoundary` para capturar errores de renderizado
inesperados (los `try/catch` no cubren errores que ocurren durante el render).

**Ajuste realizado:** se agregó la validación de nombre duplicado (excluyendo
el producto en edición) en `ProductoForm`, y un componente `ErrorBoundary`
(clase, porque los hooks no pueden implementar `componentDidCatch`) que envuelve
`<App />` en `main.jsx`.

## Reflexión (segunda etapa)

En esta etapa la IA fue especialmente útil para **diagnosticar el problema de
CORS**: en vez de asumir que la API "no funcionaba", ayudó a comparar el
comportamiento de `curl` contra el navegador y a interpretar las cabeceras de
respuesta para encontrar la causa real. También ayudó a entender por qué
ESLint marcaba el `useEffect` de persistencia como un anti-patrón y qué
alternativa seguía las reglas de React. Todas las decisiones se verificaron
ejecutando la app en un navegador real (no solo compilando): se probó crear un
producto por código de barras, la validación de duplicados y la persistencia
tras recargar la página.
