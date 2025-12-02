export type UserRecord = {
  username: string
  password: string
  name: string
  role: 'admin' | 'operator'
}

export const users: UserRecord[] = [
  {
    username: 'admin',
    password: 'admin',
    name: 'Admin Overseer',
    role: 'admin',
  },
]
