import { Routes, Route, Navigate, Link } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import NotFound from './pages/NotFound'
import Header from './components/Layout/Header'
import Footer from './components/Layout/Footer'
import { useAuth } from './context/AuthContext'

export default function App(){
  const { token } = useAuth()
  return (
    <div>
      <Header/>
      <div className="container">
        <Routes>
          <Route path="/" element={ token ? <Navigate to="/dashboard" /> : <Login/> } />
          <Route path="/dashboard" element={ token ? <Dashboard/> : <Navigate to="/" /> } />
          <Route path="*" element={<NotFound/>} />
        </Routes>
      </div>
      <Footer/>
    </div>
  )
}
