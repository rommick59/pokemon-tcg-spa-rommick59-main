<template>
  <n-card>
    <n-tabs 
      v-model:value="activeTab" 
      class="card-tabs" 
      size="large" 
      animated
      pane-wrapper-style="margin: 0 -4px"
      pane-style="padding-left: 4px; padding-right: 4px; box-sizing: border-box;"
    >
      <n-tab-pane name="Connexion" tab="Connexion">
        <LoginComponent @switchToRegister="switchToRegister" />
      </n-tab-pane>

      <n-tab-pane name="Inscription" tab="Inscription">
        <RegisterComponent @switchToLogin="switchToLogin" />
      </n-tab-pane>
    </n-tabs>
  </n-card>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import LoginComponent from '../components/Login.component.vue';
import RegisterComponent from '../components/Register.component.vue';



const activeTab = ref('Inscription');

const switchToLogin = () => {
  activeTab.value = 'Connexion';
};

const switchToRegister = () => {
  activeTab.value = 'Inscription';
};



</script>

<style scoped>
.card-tabs {
  border-radius: 8px;
  overflow: hidden;
}

.card-tabs .n-tabs-nav {
  background-color: #f5f5f5;
  padding: 8px;
  border-radius: 8px 8px 0 0;
}

.card-tabs .n-tabs-nav--bar-type .n-tabs-tab {
  padding: 10px 16px;
  font-weight: 600;
  color: #555;
  transition: all 0.3s ease;
  border-radius: 6px;
}

.card-tabs .n-tabs-nav--bar-type .n-tabs-tab:hover {
  background-color: #e0e0e0;
  cursor: pointer;
}

.card-tabs .n-tabs-nav--bar-type .n-tabs-tab.n-tabs-tab--active {
  background-color: #409EFF; /* Couleur principale (bleue) */
  color: #fff;
}

.card-tabs .n-tabs-rail {
  background-color: transparent;
}

.card-tabs .n-tabs-pane {
  padding: 16px;
}

.n-card {
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  border-radius: 12px;
  overflow: hidden;
}


</style>
