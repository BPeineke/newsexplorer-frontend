import ModalWithForm from '../ModalWithForm/ModalWithForm.jsx'

export default function LoginModal({ onClose, onSwitch }) {
  return <ModalWithForm title="Sign in" alternate="Sign up" onClose={onClose} onSwitch={onSwitch} />
}
