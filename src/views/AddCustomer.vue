<template>
  <div>
    <h2>Müşteri Ekle</h2>
    <form @submit.prevent="addCustomer" style="display: flex; flex-direction: column; gap: 1rem; max-width: 600px;">
      
      <div>
        <label>Adı Soyadı:</label><br />
        <input v-model="fullName" type="text" required style="width: 100%; padding: 0.5rem;" />
      </div>

      <div>
        <label>Yaş:</label><br />
        <input v-model.number="age" type="number" min="0" required style="width: 100%; padding: 0.5rem;" />
      </div>

      <div>
        <label>Telefon No:</label><br />
        <input v-model="phone" type="tel" required style="width: 100%; padding: 0.5rem;" />
      </div>

      <div>
        <label>Şikayetler:</label><br />
        <textarea v-model="complaints" rows="3" style="width: 100%; padding: 0.5rem;"></textarea>
      </div>

      <div>
        <label>Konulan Teşhis:</label><br />
        <textarea v-model="diagnosis" rows="2" style="width: 100%; padding: 0.5rem;"></textarea>
      </div>

      <div>
        <label>Uzman Görüşü:</label><br />
        <textarea v-model="expertOpinion" rows="2" style="width: 100%; padding: 0.5rem;"></textarea>
      </div>

      <div>
        <label>Önerilen Tedavi ve Ürünler:</label><br />
        <textarea v-model="recommendedTreatments" rows="3" style="width: 100%; padding: 0.5rem;"></textarea>
      </div>

      <button type="submit" style="padding: 0.7rem; font-size: 1rem; cursor: pointer;">Ekle</button>
    </form>

    <p v-if="message" :style="{ color: messageColor, marginTop: '1rem' }">{{ message }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { supabase } from '../services/supabase.js'

const fullName = ref('')
const age = ref(null)
const phone = ref('')
const complaints = ref('')
const diagnosis = ref('')
const expertOpinion = ref('')
const recommendedTreatments = ref('')

const message = ref('')
const messageColor = ref('green')

const addCustomer = async () => {
  if (!fullName.value.trim()) {
    message.value = 'Lütfen geçerli bir ad soyad girin.'
    messageColor.value = 'red'
    return
  }
  if (age.value === null || age.value < 0) {
    message.value = 'Lütfen geçerli bir yaş girin.'
    messageColor.value = 'red'
    return
  }
  if (!phone.value.trim()) {
    message.value = 'Lütfen geçerli bir telefon numarası girin.'
    messageColor.value = 'red'
    return
  }

  const { data, error } = await supabase.from('customers').insert([
    {
      full_name: fullName.value,
      age: age.value,
      phone: phone.value,
      complaints: complaints.value,
      diagnosis: diagnosis.value,
      expert_opinion: expertOpinion.value,
      recommended_treatments: recommendedTreatments.value,
    },
  ])

  if (error) {
    message.value = 'Ekleme sırasında hata oluştu: ' + error.message
    messageColor.value = 'red'
  } else {
    message.value = 'Müşteri başarıyla eklendi!'
    messageColor.value = 'green'

    fullName.value = ''
    age.value = null
    phone.value = ''
    complaints.value = ''
    diagnosis.value = ''
    expertOpinion.value = ''
    recommendedTreatments.value = ''
  }
}
</script>
