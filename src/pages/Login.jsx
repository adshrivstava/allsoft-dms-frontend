import { useState } from 'react'
import { generateOTP, validateOTP } from '../api/authService'
import { useAuth } from '../context/AuthContext'

// Two-step OTP login. Token is stored and then used on subsequent requests.
export default function Login(){
  const [mobile, setMobile] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()

  const sendOtp = async () => {
    if (!mobile) return alert('Enter mobile number')
    try {
      setLoading(true)
      await generateOTP(mobile)
      setOtpSent(true)
      alert('OTP sent.')
    } catch (e) {
      alert('Failed to send OTP.')
    } finally { setLoading(false) }
  }

  const verifyOtp = async () => {
    if (!otp) return alert('Enter OTP')
    try {
      setLoading(true)
      const { data } = await validateOTP(mobile, otp)
      // Expect token in response; fall back to data.token / data.data.token
      const token = data?.token || data?.data?.token
      if (!token) throw new Error('Token missing in response')
      login(token, mobile)
    } catch (e) {
      alert('OTP validation failed.')
    } finally { setLoading(false) }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Login with OTP</h2>
        <div style={{display:'grid', gap:12}}>
          <input className="input" placeholder="Mobile number" value={mobile} onChange={e=>setMobile(e.target.value)} />
          { !otpSent ? (
            <button className="btn primary" disabled={loading} onClick={sendOtp}>
              {loading ? 'Sending...' : 'Generate OTP'}
            </button>
          ) : (
            <>
              <input className="input" placeholder="Enter OTP" value={otp} onChange={e=>setOtp(e.target.value)} />
              <button className="btn primary" disabled={loading} onClick={verifyOtp}>
                {loading ? 'Verifying...' : 'Validate OTP'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
