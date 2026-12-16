import axios from 'axios';
import apiOrigin from '../constants/api_origin';
const authApi = axios.create({ baseURL: apiOrigin + '/api/auth', withCredentials: true, timeout: 20000 });
export default authApi;
