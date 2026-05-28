import api from "./axios.js";



export const getReport = async () => {
    return api.get('/report/fetch')
}