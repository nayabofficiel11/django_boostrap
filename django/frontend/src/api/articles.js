import axios from 'axios'

const API_URL = 'http://localhost:8000/api/articles/'

const authHeader = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem('access_token')}` }
})

export const getArticles  = ()           => axios.get(API_URL, authHeader())
export const createArticle = (data)      => axios.post(API_URL, data, authHeader())
export const updateArticle = (id, data)  => axios.put(`${API_URL}${id}/`, data, authHeader())
export const deleteArticle = (id)        => axios.delete(`${API_URL}${id}/`, authHeader())
