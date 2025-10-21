import axios from 'axios';
import type { IUserPayload } from '../types/Users.type';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
})



export const postUser = async (userPayload : IUserPayload ) => {
    const response: any = await api.post('/users', userPayload);
    console.log(response.data)
    return response.data
}


export const getUserById = async (id: number) => {
    try {
        const response = await api.get(`/users/${id}`);
        return response.data
    } catch (error) {
        console.error(error);
    }
}


export const postLogin = async (userPayload: IUserPayload) => {
    try {
        const response = await api.post(`/users/login`, userPayload);
        return response.data
    } catch (error) {
        console.error(error);
    }
}

