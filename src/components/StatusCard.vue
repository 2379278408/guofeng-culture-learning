<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  kind: {
    type: String,
    default: 'loading'
  },
  buttonText: {
    type: String,
    default: ''
  }
});

defineEmits(['action']);
</script>

<template>
  <section :class="['status-card', kind]">
    <h3>{{ title }}</h3>
    <p>{{ message }}</p>
    <button v-if="buttonText" class="ghost-button" type="button" @click="$emit('action')">
      {{ buttonText }}
    </button>
  </section>
</template>
