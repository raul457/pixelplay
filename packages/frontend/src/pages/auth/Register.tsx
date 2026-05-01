import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Gamepad2 } from 'lucide-react'
import { registerSchema, type RegisterInput } from '@pixel-arena/shared'
import { authService } from '@/services/auth'
import { useAuthStore } from '@/store/auth.store'
import { cn } from '@/lib/utils'

export function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { setTokens, setUser } = useAuthStore()

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  })

  async function onSubmit(data: RegisterInput) {
    setError('')
    try {
      const result = await authService.register(data)
      setTokens(result.accessToken, result.refreshToken)
      setUser(result.user)
      navigate('/')
    } catch (e: any) {
      setError(e?.response?.data?.message ?? 'Erro ao criar conta')
    }
  }

  return (
    <>
      <Helmet><title>Criar Conta — PixelArena</title></Helmet>
      <div className="min-h-screen flex items-center justify-center px-4 pt-16 pb-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-arcade-orange rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Gamepad2 className="w-8 h-8 text-white" />
            </div>
            <h1 className="font-display text-xl text-white">PixelArena</h1>
            <p className="text-gray-400 mt-2">Crie sua conta e comece a jogar!</p>
          </div>

          <div className="glass rounded-2xl p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-1">Nome completo</label>
                <input
                  {...register('name')}
                  placeholder="Seu nome"
                  className={cn('w-full px-4 py-3 bg-arcade-bg border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-colors', errors.name ? 'border-red-500' : 'border-arcade-border focus:border-arcade-orange')}
                />
                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-1">E-mail</label>
                <input
                  {...register('email')}
                  type="email"
                  placeholder="seu@email.com"
                  className={cn('w-full px-4 py-3 bg-arcade-bg border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-colors', errors.email ? 'border-red-500' : 'border-arcade-border focus:border-arcade-orange')}
                />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-1">Telefone (opcional)</label>
                <input
                  {...register('phone')}
                  placeholder="(41) 99999-0000"
                  className="w-full px-4 py-3 bg-arcade-bg border border-arcade-border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-arcade-orange transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-1">Senha</label>
                <div className="relative">
                  <input
                    {...register('password')}
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Mínimo 8 caracteres"
                    className={cn('w-full px-4 py-3 bg-arcade-bg border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-colors pr-10', errors.password ? 'border-red-500' : 'border-arcade-border focus:border-arcade-orange')}
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
              </div>

              {error && <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm">{error}</div>}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-led bg-arcade-orange text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition-colors disabled:opacity-50 flex items-center justify-center"
              >
                {isSubmitting ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 'Criar Conta'}
              </button>
            </form>

            <p className="text-center text-gray-400 text-sm mt-6">
              Já tem conta?{' '}
              <Link to="/login" className="text-arcade-orange hover:underline font-semibold">Entrar</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </>
  )
}
