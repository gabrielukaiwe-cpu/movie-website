'use client'

import { useState } from 'react'
import { Button, Form, Input, Modal, Tabs } from 'antd'
import { useAuth } from '@/lib/auth'

type Mode = 'login' | 'signup'

export default function AuthModal({
  open,
  mode,
  onModeChange,
  onClose,
}: {
  open: boolean
  mode: Mode
  onModeChange: (mode: Mode) => void
  onClose: () => void
}) {
  const { signUp, logIn } = useAuth()
  const [error, setError] = useState<string | null>(null)

  const close = () => {
    setError(null)
    onClose()
  }

  const handleLogin = (values: { email: string }) => {
    const message = logIn(values.email)
    if (message) return setError(message)
    close()
  }

  const handleSignup = (values: { name: string; email: string }) => {
    const message = signUp(values.name, values.email)
    if (message) return setError(message)
    close()
  }

  const errorText = error && <p className="mb-4 text-sm text-brand">{error}</p>

  return (
    <Modal
      open={open}
      onCancel={close}
      footer={null}
      centered
      destroyOnHidden
      title={
        <span className="text-xl font-bold">
          <span className="text-brand">Reel</span>Hub
        </span>
      }
    >
      <Tabs
        centered
        activeKey={mode}
        onChange={(key) => {
          setError(null)
          onModeChange(key as Mode)
        }}
        items={[
          {
            key: 'login',
            label: 'Login',
            children: (
              <Form layout="vertical" requiredMark={false} onFinish={handleLogin}>
                <Form.Item
                  label="Email"
                  name="email"
                  rules={[
                    { required: true, message: 'Please enter your email' },
                    { type: 'email', message: 'Please enter a valid email' },
                  ]}
                >
                  <Input placeholder="you@example.com" autoComplete="email" />
                </Form.Item>
                <Form.Item
                  label="Password"
                  name="password"
                  rules={[{ required: true, message: 'Please enter your password' }]}
                >
                  <Input.Password placeholder="Your password" autoComplete="current-password" />
                </Form.Item>
                {errorText}
                <Button type="primary" htmlType="submit" block size="large">
                  Login
                </Button>
              </Form>
            ),
          },
          {
            key: 'signup',
            label: 'Sign up',
            children: (
              <Form layout="vertical" requiredMark={false} onFinish={handleSignup}>
                <Form.Item
                  label="Full name"
                  name="name"
                  rules={[{ required: true, whitespace: true, message: 'Please enter your name' }]}
                >
                  <Input placeholder="Your name" autoComplete="name" maxLength={40} />
                </Form.Item>
                <Form.Item
                  label="Email"
                  name="email"
                  rules={[
                    { required: true, message: 'Please enter your email' },
                    { type: 'email', message: 'Please enter a valid email' },
                  ]}
                >
                  <Input placeholder="you@example.com" autoComplete="email" />
                </Form.Item>
                <Form.Item
                  label="Password"
                  name="password"
                  rules={[
                    { required: true, message: 'Please create a password' },
                    { min: 8, message: 'Password must be at least 8 characters' },
                  ]}
                >
                  <Input.Password placeholder="At least 8 characters" autoComplete="new-password" />
                </Form.Item>
                <Form.Item
                  label="Confirm password"
                  name="confirm"
                  dependencies={['password']}
                  rules={[
                    { required: true, message: 'Please confirm your password' },
                    ({ getFieldValue }) => ({
                      validator(_, value) {
                        if (!value || getFieldValue('password') === value) return Promise.resolve()
                        return Promise.reject(new Error('Passwords do not match'))
                      },
                    }),
                  ]}
                >
                  <Input.Password placeholder="Type it again" autoComplete="new-password" />
                </Form.Item>
                {errorText}
                <Button type="primary" htmlType="submit" block size="large">
                  Create account
                </Button>
              </Form>
            ),
          },
        ]}
      />
      <p className="mt-4 text-center text-xs text-white/40">
        Demo mode: accounts are saved only in this browser and passwords are never stored. Don&apos;t
        use a real password.
      </p>
    </Modal>
  )
}