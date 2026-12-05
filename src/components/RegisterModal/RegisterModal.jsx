import AuthFormFields from '../AuthFormFields/AuthFormFields.jsx'

export default function RegisterModal(props) {
  return <AuthFormFields title="Sign up" alternate="Sign in" register {...props} />
}
