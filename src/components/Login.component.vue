<template>
  <n-form>
    <n-form-item-row label="Email">
      <n-input v-model:value="email" placeholder="Entrez votre email" />
    </n-form-item-row>
    <n-form-item-row label="Mot de passe">
      <n-input v-model:value="password" type="password" placeholder="Entrez votre mot de passe" />
    </n-form-item-row>
    <n-button type="primary" block strong  @click="handleLogin">
      Se connecter
    </n-button>
    <n-space align="center">
      <n-text>Pas encore inscrit ?</n-text>
      <n-text style="color: #2d8cf0; cursor: pointer;" @click="$emit('switchToRegister')">
        S'inscrire
      </n-text>
    </n-space>
  </n-form>
</template>

<script lang="ts" setup>
import { useMessage } from 'naive-ui';
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUsersStore } from "../stores/Users.store";
defineEmits(['switchToRegister']);

const router = useRouter();
const userStore = useUsersStore();

const email = ref('');
const password = ref('');
const loading = ref(false);
const message = useMessage()


const handleLogin = async () => {
  loading.value = true;
  try {
    await userStore.login({email: email.value, password: password.value});
    await router.push('/deck-builder');
  } catch (error) {
    message.error('Email ou mot de passe incorrect');
  } finally {
    loading.value = false;
  }
};

</script>