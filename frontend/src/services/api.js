import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

export const getContacts = () => API.get('/contacts');
export const createContact = (data) => API.post('/contacts', data);

export default API;