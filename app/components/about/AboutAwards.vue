<script setup lang="ts">
interface AboutAwardsProps {
  image?: string
  alt?: string
}

withDefaults(defineProps<AboutAwardsProps>(), {
  image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDu-Xmv74ZKLjYlOxNNeoIj3RYuI0L1npIWd-UTzvFTWzK3VjYBn74X4p6adwNcXz8r73EegwZDqRbxai2WrnejatngmYR4uUo_yXC9dzkONG47sqmG6UGSK-jgqO_a0vGpWBzLzP5033a-BWciD_UPCEFWNa1I_3TDSxlU5eIiTKtDTqc4GaNV0v2kBAATstgCoeB9vFxCHx-YtggUNsWznJfhwd6WouXebZgoFafpo6U5zLH-I-o5',
  alt: 'Certificados e premiações Aline Personal Trainer'
})
</script>

<template>
  <div class="rounded-lg border-2 border-brand-green p-1 overflow-hidden h-[250px] shadow-[0_0_15px_rgba(132,204,22,0.2)]">
    <img
      :src="image"
      :alt="alt"
      class="w-full h-full object-cover rounded transition-transform duration-300 hover:scale-105"
    />
  </div>
</template>
