import bcrypt from 'bcryptjs'
import { UsersRepository } from '../repositories/users.repository.js'

interface LoginUserServiceData {
  email: string
  password: string
}

export class LoginUserService {
  constructor(
    private usersRepository: UsersRepository,
  ) {}

  async execute(data: LoginUserServiceData) {
    const user = await this.usersRepository.findByEmail(data.email)

    if (!user) {
      throw new Error('E-mail ou senha incorretos.')
    }

    const passwordMatches = await bcrypt.compare(
      data.password,
      user.passwordHash,
    )

    if (!passwordMatches) {
      throw new Error('E-mail ou senha incorretos.')
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    }
  }
}