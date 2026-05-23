import { useState } from 'react'
import { useNavigate } from 'react-router'

import { Button } from '../components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Input } from '../components/ui/input'

function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  function validate() {
    const newErrors = {}
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/

    if (!name) {
      newErrors.name = 'Name is required'
    }

    if (!email) {
      newErrors.email = 'Email is required'
    } else if (!emailRegex.test(email)) {
      newErrors.email = 'Email is not valid'
    }

    if (!username) {
      newErrors.username = 'Username is required'
    } else if (username.includes(' ')) {
      newErrors.username = 'Username must not contain spaces'
    }

    if (!password) {
      newErrors.password = 'Password is required'
    } else if (!passwordRegex.test(password)) {
      newErrors.password = 'Password must be at least 8 characters and include lowercase, uppercase, number, and special character'
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirm Password is required'
    } else if (confirmPassword !== password) {
      newErrors.confirmPassword = 'Confirm Password must match Password'
    }

    return newErrors
  }

  function handleSubmit(e) {
    e.preventDefault()

    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      const data = {
        name,
        email,
        username,
        password,
      }

      alert(JSON.stringify(data, null, 2))
      navigate('/')
    }
  }

  return (
    <Card className="mx-auto mt-8 max-w-xl">
      <CardHeader>
        <CardTitle>Register</CardTitle>
        <CardDescription>Create a new account.</CardDescription>
      </CardHeader>

      <form className="flex flex-col gap-4 px-6 pb-6" onSubmit={handleSubmit}>
        <div>
          <label className="mb-2 block text-sm font-medium">Name</label>
          <Input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <p className="mt-1 text-sm text-destructive">{errors.name}</p>}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Email</label>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <p className="mt-1 text-sm text-destructive">{errors.email}</p>}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Username</label>
          <Input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          {errors.username && <p className="mt-1 text-sm text-destructive">{errors.username}</p>}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Password</label>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && <p className="mt-1 text-sm text-destructive">{errors.password}</p>}
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Confirm Password</label>
          <Input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          {errors.confirmPassword && <p className="mt-1 text-sm text-destructive">{errors.confirmPassword}</p>}
        </div>

        <Button type="submit">Register</Button>
      </form>
    </Card>
  )
}

export default Register
