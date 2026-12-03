import ModalWithForm from '../ModalWithForm/ModalWithForm.jsx'

export default function LoginModal({ onClose, onSwitch, onSubmit }) {
  return <ModalWithForm title="Sign in" alternate="Sign up" onSubmit={onSubmit} onClose={onClose} onSwitch={onSwitch} />
}
