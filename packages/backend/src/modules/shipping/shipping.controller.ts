import { Request, Response } from 'express'

// Tabela de frete por estado (simplificada)
const SHIPPING_TABLE: Record<string, { price: number; days: number }[]> = {
  PR: [
    { price: 150, days: 3 },
    { price: 250, days: 2 },
  ],
  SP: [
    { price: 250, days: 5 },
    { price: 350, days: 3 },
  ],
  RJ: [
    { price: 280, days: 6 },
    { price: 380, days: 4 },
  ],
  MG: [
    { price: 280, days: 6 },
    { price: 380, days: 4 },
  ],
  RS: [
    { price: 200, days: 4 },
    { price: 300, days: 3 },
  ],
  SC: [
    { price: 180, days: 4 },
    { price: 280, days: 2 },
  ],
  DEFAULT: [
    { price: 400, days: 10 },
    { price: 500, days: 7 },
  ],
}

const SHIPPING_NAMES = ['Transportadora Econômica', 'Transportadora Expressa']

export async function lookupAddress(req: Request, res: Response) {
  const { cep } = req.params
  const cleanCep = cep.replace(/\D/g, '')

  if (cleanCep.length !== 8) return res.status(400).json({ message: 'CEP inválido' })

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`)
    const data = await response.json() as any

    if (data.erro) return res.status(404).json({ message: 'CEP não encontrado' })
    return res.json(data)
  } catch {
    return res.status(500).json({ message: 'Erro ao consultar CEP' })
  }
}

export async function calculate(req: Request, res: Response) {
  const { cep } = req.params
  const cleanCep = cep.replace(/\D/g, '')

  if (cleanCep.length !== 8) return res.status(400).json({ message: 'CEP inválido' })

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`)
    const data = await response.json() as any

    if (data.erro) return res.status(404).json({ message: 'CEP não encontrado' })

    const state = data.uf as string
    const options = (SHIPPING_TABLE[state] ?? SHIPPING_TABLE.DEFAULT).map((opt, i) => ({
      id: `option_${i}`,
      name: SHIPPING_NAMES[i],
      price: opt.price,
      estimatedDays: opt.days,
    }))

    return res.json({ options, address: data })
  } catch {
    return res.status(500).json({ message: 'Erro ao calcular frete' })
  }
}
