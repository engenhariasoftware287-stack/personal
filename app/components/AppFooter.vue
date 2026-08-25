<script setup lang="ts">
import { ref } from 'vue'

const email = ref('')
const isSubscribed = ref(false)

function handleSubmit() {
  if (email.value) {
    isSubscribed.value = true
    email.value = ''
    setTimeout(() => {
      isSubscribed.value = false
    }, 3000)
  }
}
</script>

<template>
  <!-- BEGIN: Footer -->
  <footer id="contact" class="bg-[var(--bg-card)] border-t border-gray-800 pt-16 pb-12">
    <div class="container mx-auto px-6">
      <!-- Brand Header in Footer -->
      <div class="mb-12 pb-8 border-b border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6">
        <a class="flex items-center gap-2.5 text-2xl font-bold tracking-wider text-white group select-none" href="#">
          <svg class="w-8 h-8 text-neon transition-transform duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(179,255,0,0.5)] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M13 10V3L4 14h7v7l9-11h-7z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
          </svg>
          <div class="flex flex-col sm:flex-row sm:items-baseline sm:gap-1.5 leading-none">
            <span class="font-black tracking-wider text-white">ALINE</span>
            <span class="font-bold text-xs tracking-widest uppercase text-neon">PERSONAL TRAINER</span>
          </div>
        </a>
        <p class="text-sm text-gray-400 text-center md:text-right max-w-md">
          Treinamento de alta performance, saúde integrada e resultados extraordinários com metodologia exclusiva.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
      <!-- Contact Column -->
      <div>
        <h5 class="font-bold mb-4 uppercase text-white">Contato</h5>
        <ul class="text-sm text-gray-400 space-y-2">
          <li><a href="#" class="hover:text-neon transition">Fale Conosco</a></li>
          <li><a href="#" class="hover:text-neon transition">Dúvidas Frequentes</a></li>
          <li><a href="#" class="hover:text-neon transition">Suporte</a></li>
        </ul>
      </div>

      <!-- Privacy Column -->
      <div>
        <h5 class="font-bold mb-4 uppercase text-white">Privacidade</h5>
        <ul class="text-sm text-gray-400 space-y-2">
          <li><a href="#" class="hover:text-neon transition">Termos de Uso</a></li>
          <li><a href="#" class="hover:text-neon transition">Política de Privacidade</a></li>
        </ul>
      </div>

      <!-- Social Media Column -->
      <div>
        <h5 class="font-bold mb-4 uppercase text-white">Redes Sociais</h5>
        <div class="flex gap-4">
          <a
            class="text-gray-400 hover:text-neon transition"
            href="#"
            aria-label="Twitter / X"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
            </svg>
          </a>
          <a
            class="text-gray-400 hover:text-neon transition"
            href="#"
            aria-label="Instagram"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
          <a
            class="text-gray-400 hover:text-neon transition"
            href="#"
            aria-label="YouTube"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
            </svg>
          </a>
        </div>
      </div>

      <!-- Email Subscription Column -->
      <div>
        <h5 class="font-bold mb-4 uppercase text-white">Receba Novidades</h5>
        <form class="flex gap-2" @submit.prevent="handleSubmit">
          <input
            v-model="email"
            class="bg-black border border-gray-700 text-white text-sm rounded-md px-3 py-2 w-full focus:outline-none focus:border-neon"
            placeholder="Digite seu e-mail"
            type="email"
            required
          />
          <button
            class="bg-neon text-black font-bold px-4 py-2 rounded-md hover:bg-[#99cc00] transition"
            type="submit"
          >
            ENVIAR
          </button>
        </form>
        <p v-if="isSubscribed" class="text-neon text-xs mt-2">Obrigado por se inscrever!</p>
      </div>
    </div>

    <!-- Bottom Copyright -->
    <div class="pt-8 border-t border-gray-800/60 text-center text-xs text-gray-500">
      <p>© {{ new Date().getFullYear() }} ALINE Personal Trainer. Todos os direitos reservados.</p>
    </div>
  </div>
</footer>
  <!-- END: Footer -->
</template>
