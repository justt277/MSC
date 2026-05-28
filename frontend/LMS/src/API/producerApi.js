import api from "./axios.js";


export const createProducer = async (data) => {
    return api.post('/producer/create', data);
}

export const getProducers = async () => {
    return api.get('/producer/fetch');
}

export const patchProducer = async (_id, data) => {
    return api.patch(`/producer/patch/${_id}`, data);
}

export const updateProducer = async (_id, data) => {
    return api.put(`/producer/put/${_id}`, data);
}

export const deleteProducer = async (_id) => {
    return api.delete(`/producer/remove/${_id}`);
}
