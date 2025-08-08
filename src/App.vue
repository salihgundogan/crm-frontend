<template>
  <div id="app" style="padding: 2rem;">
    <!-- Butonlar sadece selected === null ise gösterilsin -->
    <div v-if="selected === null" style="display: flex; gap: 2rem;">
      <button
        @click="selected = 'add'"
        style="flex: 1; padding: 2rem; font-size: 1.5rem; cursor: pointer;"
      >
        Müşteri Ekle
      </button>

      <button
        @click="selected = 'inquiry'"
        style="flex: 1; padding: 2rem; font-size: 1.5rem; cursor: pointer;"
      >
        Müşteri Sorgulama
      </button>
    </div>

    <!-- Seçime göre ilgili içerik gösterilsin -->
    <div v-else style="margin-top: 2rem;">
      <button @click="selected = null" style="margin-bottom: 1rem;">Geri</button>

      <AddCustomer v-if="selected === 'add'" />
      <CustomerInquiry v-if="selected === 'inquiry'" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AddCustomer from './views/AddCustomer.vue'
import CustomerInquiry from './views/CustomerInquiry.vue'

const selected = ref(null)
</script>
