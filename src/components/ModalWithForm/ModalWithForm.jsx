import { useEffect, useRef } from 'react'
import closeIcon from '../../images/icons/close.svg'

export default function ModalWithForm({ title, alternate, register, onClose, onSwitch, onSubmit }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      className="modal"
      ref={dialogRef}
      aria-labelledby="modal-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <form className="modal__content" onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}>
        <button className="modal__close" type="button" aria-label="Close" onClick={onClose}>
          <img src={closeIcon} width="24" height="24" alt="" />
        </button>
        <h2 id="modal-title">{title}</h2>
        <p>Demo only. Use a made-up email and password.</p>
        <label>Email<input type="email" required autoComplete="email" placeholder="Enter email" /></label>
        <label>Password<input type="password" required autoComplete={register ? 'new-password' : 'current-password'} placeholder="Enter password" /></label>
        {register && <label>Username<input required autoComplete="username" placeholder="Enter username" /></label>}
        <button className="modal__submit" type="submit">{title}</button>
        <p>or <button className="modal__switch" type="button" onClick={onSwitch}>{alternate}</button></p>
      </form>
    </dialog>
  )
}
