import './ResumenInventario.css'
import { formatearPrecio } from '../../utils/formato'

// Tarjeta individual de métrica. Reutilizable vía props (etiqueta, valor, tono).
function Tarjeta({ etiqueta, valor, tono = 'neutro' }) {
  return (
    <div className={`tarjeta tarjeta--${tono}`}>
      <span className="tarjeta__valor">{valor}</span>
      <span className="tarjeta__etiqueta">{etiqueta}</span>
    </div>
  )
}

// Panel de resumen (KPIs). Recibe las métricas ya calculadas por props.
function ResumenInventario({ resumen }) {
  return (
    <section className="resumen" aria-label="Resumen del inventario">
      <Tarjeta etiqueta="Productos" valor={resumen.total} />
      <Tarjeta etiqueta="Stock bajo" valor={resumen.bajos} tono="alerta" />
      <Tarjeta etiqueta="Agotados" valor={resumen.agotados} tono="critico" />
      <Tarjeta
        etiqueta="Valor inventario"
        valor={formatearPrecio(resumen.valorTotal)}
        tono="ok"
      />
    </section>
  )
}

export default ResumenInventario
