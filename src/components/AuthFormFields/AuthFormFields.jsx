import { useState } from 'react'
import ModalWithForm from '../ModalWithForm/ModalWithForm.jsx'

const emailField = {
  name: 'email', label: 'Email', type: 'email', autoComplete: 'email', maxLength: 254,
}
const usernameField = {
  name: 'name', label: 'Username', type: 'text', autoComplete: 'username', minLength: 2, maxLength: 30,
}

function validate(input) {
  if (!input.value.trim()) return 'Please fill out this field.'
  if (input.validity.typeMismatch) return 'Please enter a valid email address.'
  if (input.minLength > 0 && input.value.trim().length < input.minLength) {
    return 'Enter at least ' + input.minLength + ' characters.'
  }
  return ''
}

export default function AuthFormFields({ register = false, onSubmit, ...modal }) {
  const [errors, setErrors] = useState({})
  const fields = [emailField, {
    name: 'password',
    label: 'Password',
    type: 'password',
    autoComplete: register ? 'new-password' : 'current-password',
    minLength: 8,
    maxLength: 72,
  }]
  if (register) fields.push(usernameField)

  function updateError(input) {
    setErrors((current) => ({ ...current, [input.name]: validate(input) }))
  }

  function submit(form) {
    const next = Object.fromEntries(fields.map(({ name }) => [name, validate(form.elements.namedItem(name))]))
    setErrors(next)
    const firstInvalid = fields.find(({ name }) => next[name])
    if (firstInvalid) {
      form.elements.namedItem(firstInvalid.name).focus()
      return
    }
    const data = new FormData(form)
    onSubmit({ email: data.get('email'), name: register ? data.get('name').trim() : undefined })
  }

  return (
    <ModalWithForm {...modal} onSubmit={submit}>
      <p className="modal__demo-note">Use a made-up email and password for this demo.</p>
      <div className="modal__fields">
        {fields.map(({ label, ...input }) => (
          <div className="modal__field" key={input.name}>
            <label htmlFor={'auth-' + input.name}>{label}</label>
            <input
              {...input}
              id={'auth-' + input.name}
              placeholder={'Enter ' + label.toLowerCase()}
              required
              aria-invalid={Boolean(errors[input.name])}
              aria-describedby={errors[input.name] ? 'auth-error-' + input.name : undefined}
              onBlur={(event) => updateError(event.currentTarget)}
              onChange={(event) => { if (errors[input.name]) updateError(event.currentTarget) }}
            />
            {errors[input.name] && (
              <p className="modal__error" id={'auth-error-' + input.name} role="alert">{errors[input.name]}</p>
            )}
          </div>
        ))}
      </div>
    </ModalWithForm>
  )
}
