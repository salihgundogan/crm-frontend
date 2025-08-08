<template>
  <div>
    <h1>Müşteri Listesi</h1>
    <ul>
      <li v-for="customer in customers" :key="customer.id">
        {{ customer.first_name }} {{ customer.last_name }} - {{ customer.phone }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from '../services/supabase'

const customers = ref([])

const fetchCustomers = async () => {
  const { data, error } = await supabase
    .from('customers')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Müşteri çekme hatası:', error)
  } else {
    customers.value = data
  }
}

onMounted(() => {
  fetchCustomers()
})
</script>
