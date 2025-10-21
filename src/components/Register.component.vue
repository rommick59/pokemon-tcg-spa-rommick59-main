<template>
    <n-form>
        <n-form-item-row label="Email">
            <n-input v-model:value="email" placeholder="Entrez votre email" />
        </n-form-item-row>
        <n-form-item-row label="Mot de passe">
            <n-input v-model:value="password" type="password" placeholder="Entrez votre mot de passe" />
        </n-form-item-row>
        <n-form-item-row label="Confirmer le mot de passe">
            <n-input v-model:value="passwordConfirm" type="password" placeholder="Confirmez votre mot de passe" />
        </n-form-item-row>
        <n-button type="success" block strong @click="handleRegister">
            S'inscrire
        </n-button>
        <n-space align="center">
            <n-text>Déjà inscrit ?</n-text>
            <n-text style="color: #2d8cf0; cursor: pointer;" @click="$emit('switchToLogin')">
                Se connecter
            </n-text>
        </n-space>
    </n-form>
</template>

<script lang="ts" setup>
import { useUsersStore } from '../stores/Users.store';
import { ref } from 'vue';
defineEmits(['switchToLogin']);


const email = ref('');
const password = ref('');
const passwordConfirm = ref('');
const userStore = useUsersStore();

const handleRegister = () => {
  if (email.value && password.value){
    if (password.value !== passwordConfirm.value){
      return console.error('Mot de passe incorrect')
    }
  userStore.register(
    {
      email : email.value,
      password : password.value
    }
  );
  }
}
</script>