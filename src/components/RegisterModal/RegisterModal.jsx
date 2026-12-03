import ModalWithForm from '../ModalWithForm/ModalWithForm.jsx'

export default function RegisterModal({ onClose, onSwitch, onSubmit }) {
  return <ModalWithForm title="Sign up" alternate="Sign in" register onSubmit={onSubmit} onClose={onClose} onSwitch={onSwitch} />
}
