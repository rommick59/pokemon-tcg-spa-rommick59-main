import {defineStore} from 'pinia';
import type { IUserPayload , IUser} from '../types/Users.type';
import { postUser, postLogin , getUserById} from '../apis/Users.api.ts';
import { ref } from 'vue';


export const useUsersStore = defineStore('users', () => {
    const currentUser = ref<IUser | null>(null);

    const register = async(userPayload:IUserPayload) => {
        try {
            await postUser(userPayload);
        } catch (error: any) {
            console.log('Error registering user: ', error);
        }
    };


    const login = async (userPayload: IUserPayload) => {
        const data = await postLogin(userPayload);
        currentUser.value = data.user;
        localStorage.setItem('token', data.token);
        localStorage.setItem('userId', data.user.id);
    }


    const fetchCurrentUser = async () => {
        const data = await getUserById(Number(localStorage.getItem('userId')));
        currentUser.value = {id: data.id, email: data.email};
    }

    return {
        currentUser,
        register,
        login,
        fetchCurrentUser
    }



});