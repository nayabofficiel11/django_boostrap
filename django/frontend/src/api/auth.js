import axios from 'axios'

const BASE = 'http://localhost:8000/api/auth'

export const login = (username, password) =>
  axios.post(`${BASE}/login/`, { username, password })
