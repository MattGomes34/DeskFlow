import bcrypt from 'bcryptjs'
import { UsersRepository } from '../repositories/users.repository.js'

interface CreateUserServiceData {
  name: string
  email: string
  password: string
}

export class CreateUserService {
  constructor(
    private usersRepository: UsersRepository,
  ) {}

  async execute(data: CreateUserServiceData) {
    const existingUser = await this.usersRepository.findByEmail(data.email)

    if (existingUser) {
      throw new Error('Email já cadastrado.')
    }

    const passwordHash = await bcrypt.hash(data.password, 10)

    const user = await this.usersRepository.create({
      name: data.name,
      email: data.email,
      passwordHash,
    })

    return user
  }
}