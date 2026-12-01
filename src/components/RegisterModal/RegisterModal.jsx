import ModalWithForm from '../ModalWithForm/ModalWithForm.jsx'

export default function RegisterModal({ onClose, onSwitch }) {
  return <ModalWithForm title="Sign up" alternate="Sign in" register onClose={onClose} onSwitch={onSwitch} />
}
