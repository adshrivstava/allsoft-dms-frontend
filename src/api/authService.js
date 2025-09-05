import axios from 'axios'
import { getBaseUrl } from './settings'

const BASE = getBaseUrl()

// Generates OTP for the provided mobile number
export const generateOTP = (mobile_number) => {
  return axios.post(`${BASE}/generateOTP`, { mobile_number })
}

// Validates OTP and returns token
export const validateOTP = (mobile_number, otp) => {
  return axios.post(`${BASE}/validateOTP`, { mobile_number, otp })
}
