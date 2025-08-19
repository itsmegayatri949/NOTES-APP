import axios from 'axios';


const API = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:33400/api' });


export const fetchNotes = (params) => API.get('/notes', { params }).then(r => r.data);
export const fetchNote = (id) => API.get(`/notes/${id}`).then(r => r.data);
export const createNote = (payload) => API.post('/notes', payload).then(r => r.data);
export const updateNote = (id, payload) => API.put(`/notes/${id}`, payload).then(r => r.data);
export const deleteNote = (id) => API.delete(`/notes/${id}`).then(r => r.data);