<template>
  <Transition name="slide">
    <div
      v-if="visible"
      :class="[
        'fixed top-4 right-4 z-50 flex items-center gap-3 px-5 py-4 rounded-xl shadow-2xl backdrop-blur-md border max-w-md',
        type === 'error'
          ? 'bg-red-500/20 border-red-500/50 text-red-100'
          : 'bg-green-500/20 border-green-500/50 text-green-100'
      ]"
    >
      <AlertCircle v-if="type === 'error'" :size="22" />
      <CheckCircle2 v-else :size="22" />
      <span class="font-medium text-sm">{{ message }}</span>
      <button @click="close" class="ml-2 hover:opacity-70 transition">
        <X :size="20" />
      </button>
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { AlertCircle, CheckCircle2, X } from 'lucide-vue-next';

const props = defineProps({
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    default: 'success',
    validator: (value) => ['success', 'error'].includes(value)
  },
  duration: {
    type: Number,
    default: 4000
  }
});

const emit = defineEmits(['close']);

const visible = ref(true);

const close = () => {
  visible.value = false;
  setTimeout(() => emit('close'), 300);
};

onMounted(() => {
  setTimeout(close, props.duration);
});
</script>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from {
  transform: translateX(100%);
  opacity: 0;
}

.slide-leave-to {
  transform: translateX(100%);
  opacity: 0;
}
</style>