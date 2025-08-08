<template>
  <div>
    <h2>Müşteri Sorgulama</h2>

    <!-- Eğer müşteri seçili değilse liste göster -->
    <div v-if="!selectedCustomer">
      <input
        type="text"
        v-model="searchTerm"
        placeholder="İsim, telefon ile ara"
        @input="filterCustomers"
        style="margin-bottom: 1rem; padding: 0.5rem; width: 100%; box-sizing: border-box;"
      />

      <div v-if="filteredCustomers.length > 0" style="display: flex; flex-direction: column; gap: 1rem;">
        <div
          v-for="customer in filteredCustomers"
          :key="customer.id"
          style="border: 1px solid #ccc; border-radius: 8px; padding: 1rem; background: #f9f9f9; cursor: pointer;"
          @click="selectCustomer(customer)"
        >
          <h3>{{ customer.full_name }} ({{ customer.age }} yaş)</h3>
          <p><strong>Telefon:</strong> {{ customer.phone }}</p>
          <p><strong>Şikayetler:</strong> {{ customer.complaints || '-' }}</p>
          <p><strong>Teşhis:</strong> {{ customer.diagnosis || '-' }}</p>
          <p><strong>Uzman Görüşü:</strong> {{ customer.expert_opinion || '-' }}</p>
          <p><strong>Önerilen Tedaviler:</strong> {{ customer.recommended_treatments || '-' }}</p>
        </div>
      </div>

      <p v-else>Müşteri bulunamadı.</p>
    </div>

    <!-- Müşteri seçilmişse detay göster -->
    <div v-else>
      <button @click="selectedCustomer = null" style="margin-bottom: 1rem;">Geri</button>

      <h2>Müşteri Detayı / Güncelle</h2>

      <form @submit.prevent="updateCustomer" style="display: flex; flex-direction: column; gap: 1rem; max-width: 600px;">
        <div>
          <label>Adı Soyadı:</label><br />
          <input v-model="form.full_name" type="text" required style="width: 100%; padding: 0.5rem;" />
        </div>

        <div>
          <label>Yaş:</label><br />
          <input v-model.number="form.age" type="number" min="0" required style="width: 100%; padding: 0.5rem;" />
        </div>

        <div>
          <label>Telefon No:</label><br />
          <input v-model="form.phone" type="tel" required style="width: 100%; padding: 0.5rem;" />
        </div>

        <div>
          <label>Şikayetler:</label><br />
          <textarea v-model="form.complaints" rows="3" style="width: 100%; padding: 0.5rem;"></textarea>
        </div>

        <div>
          <label>Konulan Teşhis:</label><br />
          <textarea v-model="form.diagnosis" rows="2" style="width: 100%; padding: 0.5rem;"></textarea>
        </div>

        <div>
          <label>Uzman Görüşü:</label><br />
          <textarea v-model="form.expert_opinion" rows="2" style="width: 100%; padding: 0.5rem;"></textarea>
        </div>

        <div>
          <label>Önerilen Tedavi ve Ürünler:</label><br />
          <textarea v-model="form.recommended_treatments" rows="3" style="width: 100%; padding: 0.5rem;"></textarea>
        </div>

        <button type="submit" style="padding: 0.7rem; font-size: 1rem; cursor: pointer;">Güncelle</button>
      </form>

      <p v-if="message" :style="{ color: messageColor, marginTop: '1rem' }">{{ message }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from '../services/supabase.js'

const customers = ref([])
const filteredCustomers = ref([])
const searchTerm = ref('')
const selectedCustomer = ref(null)

const message = ref('')
const messageColor = ref('green')

// Form datası, seçilen müşterinin kopyası
const form = ref({
  full_name: '',
  age: null,
  phone: '',
  complaints: '',
  diagnosis: '',
  expert_opinion: '',
  recommended_treatments: '',
})

const fetchCustomers = async () => {
  const { data, error } = await supabase
    .from('customers')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Müşteri çekme hatası:', error)
  } else {
    customers.value = data
    filteredCustomers.value = data
  }
}

const filterCustomers = () => {
  const term = searchTerm.value.toLowerCase().trim()
  if (!term) {
    filteredCustomers.value = customers.value
    return
  }

  filteredCustomers.value = customers.value.filter((c) => {
    return (
      c.full_name.toLowerCase().includes(term) ||
      c.phone.toLowerCase().includes(term) ||
      (c.diagnosis && c.diagnosis.toLowerCase().includes(term)) ||
      (c.complaints && c.complaints.toLowerCase().includes(term))
    )
  })
}

const selectCustomer = (customer) => {
  selectedCustomer.value = customer
  // Formu seçilen müşterinin bilgileri ile doldur
  form.value = { ...customer }
  message.value = ''
}

// Güncelleme fonksiyonu
const updateCustomer = async () => {
  const { data, error } = await supabase
    .from('customers')
    .update({
      full_name: form.value.full_name,
      age: form.value.age,
      phone: form.value.phone,
      complaints: form.value.complaints,
      diagnosis: form.value.diagnosis,
      expert_opinion: form.value.expert_opinion,
      recommended_treatments: form.value.recommended_treatments,
    })
    .eq('id', selectedCustomer.value.id)

  if (error) {
    message.value = 'Güncelleme sırasında hata oluştu: ' + error.message
    messageColor.value = 'red'
  } else {
    message.value = 'Müşteri başarıyla güncellendi!'
    messageColor.value = 'green'

    // Güncel veriyi customers listesinde de güncelle
    const idx = customers.value.findIndex((c) => c.id === selectedCustomer.value.id)
    if (idx !== -1) {
      customers.value[idx] = { ...form.value, id: selectedCustomer.value.id }
      filterCustomers()
    }
  }
}

onMounted(() => {
  fetchCustomers()
})
</script>
