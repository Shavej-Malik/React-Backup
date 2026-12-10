import axios from 'axios'

// const API_URL = 'https://api.rawg.io/api/games'
// const API_KEY = '7c6394ed6ec34a639c7fc3a29bd1a915'
export const api = axios.create({
    // baseURL:`${API_URL}?key=${API_KEY}`
    baseURL:`https://api.rawg.io/api/`
})