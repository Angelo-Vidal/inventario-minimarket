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

## Reflexión

La IA fue útil para **acelerar decisiones de arquitectura** y recordar buenas
prácticas (inmutabilidad del estado, componentes controlados, separación de
responsabilidades). Todas las sugerencias fueron **revisadas, adaptadas y
verificadas** ejecutando el proyecto; varias se modificaron (carpetas por
componente, validaciones propias, métricas con `useMemo`, `ajustarStock`) según
las necesidades reales del caso.
