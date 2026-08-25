<script setup lang="ts">
interface SidebarProps {
  selectedCategory: string
  selectedSizes: string[]
  minPrice: number
  maxPrice: number
}

const props = defineProps<SidebarProps>()

const emit = defineEmits<{
  (e: 'update:selectedCategory', value: string): void
  (e: 'update:selectedSizes', value: string[]): void
  (e: 'update:minPrice', value: number): void
  (e: 'update:maxPrice', value: number): void
}>()

const categories = [
  { id: 'supplements', name: 'Suplementos' },
  { id: 'clothing', name: 'Vestuário' },
  { id: 'accessories', name: 'Acessórios' }
]

const sizes = ['P', 'M', 'G', 'GG']

function toggleSize(size: string) {
  const current = [...props.selectedSizes]
  const index = current.indexOf(size)
  if (index > -1) {
    current.splice(index, 1)
  } else {
    current.push(size)
  }
  emit('update:selectedSizes', current)
}

function handleCategoryClick(categoryId: string) {
  if (props.selectedCategory === categoryId) {
    emit('update:selectedCategory', 'all')
  } else {
    emit('update:selectedCategory', categoryId)
  }
}
</script>

<template>
  <aside class="w-full lg:w-64 flex-shrink-0 flex flex-col gap-8">
    <!-- Categories -->
    <div>
      <h3 class="font-bold text-sm mb-4 text-slate-800 tracking-wider uppercase">
        CATEGORIAS
      </h3>
      <ul class="flex flex-col text-sm text-gray-600">
        <li
          v-for="cat in categories"
          :key="cat.id"
          :class="[
            'flex items-center justify-between py-2.5 border-b border-gray-100 cursor-pointer transition-colors font-medium',
            selectedCategory === cat.id ? 'text-apex-orange font-bold' : 'hover:text-apex-orange'
          ]"
          @click="handleCategoryClick(cat.id)"
        >
          <span>{{ cat.name }}</span>
          <i
            class="fa-solid fa-chevron-right text-[10px] transition-transform"
            :class="{ 'rotate-90 text-apex-orange': selectedCategory === cat.id }"
          ></i>
        </li>
      </ul>
    </div>

    <!-- Sizes -->
    <div>
      <h3 class="font-bold text-sm mb-4 text-slate-800 tracking-wider uppercase">
        TAMANHOS
      </h3>
      <div class="flex flex-col gap-3 text-sm text-gray-600">
        <label
          v-for="size in sizes"
          :key="size"
          class="flex items-center gap-3 cursor-pointer select-none"
        >
          <input
            type="checkbox"
            :checked="selectedSizes.includes(size)"
            class="w-4 h-4 rounded border-gray-300 text-apex-orange focus:ring-apex-orange"
            @change="toggleSize(size)"
          />
          <span class="font-medium text-slate-700">{{ size }}</span>
        </label>
      </div>
    </div>

    <!-- Price Range -->
    <div>
      <h3 class="font-bold text-sm mb-4 text-slate-800 tracking-wider uppercase">
        FAIXA DE PREÇO
      </h3>
      <div class="mb-4 range-slider-container w-full h-4 flex items-center">
        <div class="range-slider-active-track"></div>
        <input
          type="range"
          min="0"
          max="200"
          :value="minPrice"
          class="w-full appearance-none bg-transparent"
          @input="emit('update:minPrice', Number(($event.target as HTMLInputElement).value))"
        />
        <input
          type="range"
          min="0"
          max="200"
          :value="maxPrice"
          class="w-full appearance-none bg-transparent absolute top-0 left-0"
          @input="emit('update:maxPrice', Number(($event.target as HTMLInputElement).value))"
        />
      </div>
      <div class="flex items-center gap-2">
        <div class="relative w-full">
          <span class="absolute left-2.5 top-2 text-xs text-gray-400">R$</span>
          <input
            type="number"
            :value="minPrice"
            placeholder="Min"
            class="w-full text-sm pl-7 pr-2 py-2 border border-gray-200 rounded text-gray-700 focus:outline-none focus:border-apex-orange"
            @input="emit('update:minPrice', Number(($event.target as HTMLInputElement).value))"
          />
        </div>
        <span class="text-gray-400 font-bold">-</span>
        <div class="relative w-full">
          <span class="absolute left-2.5 top-2 text-xs text-gray-400">R$</span>
          <input
            type="number"
            :value="maxPrice"
            placeholder="Max"
            class="w-full text-sm pl-7 pr-2 py-2 border border-gray-200 rounded text-gray-700 focus:outline-none focus:border-apex-orange"
            @input="emit('update:maxPrice', Number(($event.target as HTMLInputElement).value))"
          />
        </div>
      </div>
    </div>
  </aside>
</template>
