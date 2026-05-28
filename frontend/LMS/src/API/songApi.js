import api from "./axios.js";


export const createSong = async (data) => {
    return api.post('/song/create', data);
}

export const getSongs = async () => {
    return api.get('/song/fetch');
}

export const patchSong = async (_id, data) => {
    return api.patch(`/song/patch/${_id}`, data);
}

export const deleteSong = async (_id) => {
    return api.delete(`/song/remove/${_id}`);
}
