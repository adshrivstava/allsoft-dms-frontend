import { useState } from 'react'

// Static admin form (no backend call required per assignment)
// Demonstrates ability to create users via simple form; values can be logged or shown.
export default function AdminUserForm(){
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // No API endpoint required in assignment; we just show a confirmation.
    alert(`User created (static): ${username}`)
    setUsername(''); setPassword('')
  }

  return (
    <div className="card" style={{marginTop:16}}>
      <h3>Create User (Static)</h3>
      <form onSubmit={handleSubmit} className="row">
        <div className="col-6">
          <label>Username</label>
          <input className="input" value={username} onChange={e=>setUsername(e.target.value)} placeholder="Enter username" />
        </div>
        <div className="col-6">
          <label>Password</label>
          <input type="password" className="input" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter password" />
        </div>
        <div className="col-12" style={{marginTop:12}}>
          <button className="btn primary" type="submit">Create</button>
        </div>
      </form>
    </div>
  )
}
