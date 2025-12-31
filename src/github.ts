import axios from 'axios'

export interface GitHubUser {
  id: number
  login: string
  avatar_url: string
  html_url: string
}

export const searchUsers = async (query: string) => {
  if (!query) return []

  const response = await axios.get(
    `https://api.github.com/search/users?q=${query}`
  )

  return response.data.items as GitHubUser[]
}
