import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { searchUsers, GitHubUser } from './api/github'

function App() {
  const [query, setQuery] = useState('')

  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['github-users', query],
    queryFn: () => searchUsers(query),
    enabled: !!query, // only run when query exists
  })

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>GitScout</h1>

      <input
        type="text"
        placeholder="Search GitHub users..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ width: '100%', padding: '8px', marginBottom: '16px' }}
      />

      {/* Loading State */}
      {isLoading && <p>Loading...</p>}

      {/* Error State */}
      {isError && <p>Error fetching users</p>}

      {/* Data State */}
      {data && (
        <ul>
          {data.map((user: GitHubUser) => (
            <li key={user.id} style={{ marginBottom: '10px' }}>
              <a href={user.html_url} target="_blank">
                {user.login}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App

