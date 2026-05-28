import api from "./axios.js";


export const createArtist = async (data) => {
    return api.post('/artist/create', data);
}

export const getArtists = async () => {
    return api.get('/artist/fetch');
}

export const patchArtist = async (_id, data) => {
    return api.patch(`/artist/patch/${_id}`, data);
}

export const updateArtist = async (_id, data) => {
    return api.put(`/artist/put/${_id}`, data);
}

export const deleteArtist = async (_id) => {
    return api.delete(`/artist/remove/${_id}`);
}
