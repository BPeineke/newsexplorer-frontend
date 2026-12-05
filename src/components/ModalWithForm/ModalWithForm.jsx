import { useEffect, useId, useRef } from 'react'
import closeIcon from '../../images/icons/close.svg'

export default function ModalWithForm({ title, alternate, children, onClose, onSwitch, onSubmit }) {
  const dialogRef = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      className="modal"
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
        <button className="modal__close" type="button" aria-label="Close" onClick={onClose}>
          <img src={closeIcon} width="24" height="24" alt="" />
        </button>
      <form className="modal__content" noValidate onSubmit={(event) => {
        event.preventDefault()
        onSubmit(event.currentTarget)
      }}>
        <h2 id={titleId}>{title}</h2>
        {children}
        <button className="modal__submit" type="submit">{title}</button>
        <p className="modal__alternate">or <button className="modal__switch" type="button" onClick={onSwitch}>{alternate}</button></p>
      </form>
    </dialog>
  )
}
