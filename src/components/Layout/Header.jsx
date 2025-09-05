import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function Header(){
  const { token, logout } = useAuth()
  return (
    <header className="nav">
      <div className="inner container" style={{color:'#fff'}}>
        <div className="brand">Allsoft DMS</div>
        <nav>
          { token ? (<>
            <Link to="/dashboard">Dashboard</Link>
            <button className="btn" onClick={logout}>Logout</button>
          </>) : (<Link to="/">Login</Link>)}
        </nav>
      </div>
    </header>
  )
}
