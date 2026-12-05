import AuthFormFields from '../AuthFormFields/AuthFormFields.jsx'

export default function LoginModal(props) {
  return <AuthFormFields title="Sign in" alternate="Sign up" {...props} />
}
