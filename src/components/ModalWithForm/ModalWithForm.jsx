import { useEffect, useRef } from 'react'

export default function ModalWithForm({ title, alternate, register, onClose, onSwitch }) {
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
      <form className="modal__content" onSubmit={(event) => event.preventDefault()}>
        <button className="modal__close" type="button" aria-label="Close" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path d="m5 5 14 14M19 5 5 19" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
        <h2 id="modal-title">{title}</h2>
        <label>Email<input type="email" required autoComplete="email" placeholder="Enter email" /></label>
        <label>Password<input type="password" required autoComplete={register ? 'new-password' : 'current-password'} placeholder="Enter password" /></label>
        {register && <label>Username<input required autoComplete="username" placeholder="Enter username" /></label>}
        <button className="modal__submit" type="submit" disabled>{title}</button>
        <p>or <button className="modal__switch" type="button" onClick={onSwitch}>{alternate}</button></p>
      </form>
    </dialog>
  )
}
