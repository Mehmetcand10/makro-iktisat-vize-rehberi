<script setup lang="ts">
import { ref } from 'vue'

withDefaults(
  defineProps<{
    baslik?: string
  }>(),
  { baslik: 'Çözümü göster' }
)

const acik = ref(false)
</script>

<template>
  <div class="exam-solution">
    <button
      type="button"
      class="es-btn"
      :aria-expanded="acik"
      @click="acik = !acik"
    >
      {{ acik ? '▼ Çözümü gizle' : `▶ ${baslik}` }}
    </button>
    <Transition name="es-fade">
      <div v-show="acik" class="es-body">
        <div class="es-inner markdown-body">
          <slot />
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.exam-solution {
  margin: 0.75rem 0 1.25rem;
}
.es-btn {
  font: inherit;
  font-size: 0.95rem;
  font-weight: 600;
  padding: 0.45rem 0.9rem;
  border-radius: 8px;
  border: none;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
  cursor: pointer;
  transition: filter 0.15s ease, transform 0.1s ease;
}
.es-btn:hover {
  filter: brightness(1.08);
}
.es-body {
  margin-top: 0.65rem;
  padding: 0.85rem 1rem 0.25rem;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}
.es-inner :deep(p),
.es-inner :deep(ul),
.es-inner :deep(ol) {
  margin: 0.5rem 0;
}
.es-inner :deep(.katex-display) {
  margin: 0.75rem 0;
}
.es-fade-enter-active,
.es-fade-leave-active {
  transition: opacity 0.2s ease;
}
.es-fade-enter-from,
.es-fade-leave-to {
  opacity: 0;
}
</style>
