import './Modal.css'

// Modal reutilizable. Recibe su contenido vía `children` (composición) y un
// callback `onCerrar`. Cierra al hacer clic en el fondo oscuro.
function Modal({ children, onCerrar }) {
  return (
    <div className="modal__fondo" onClick={onCerrar}>
      <div
        className="modal__caja"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  )
}

export default Modal
