<script setup>
import { onMounted, ref } from 'vue';
import AppShell from '../components/AppShell.vue';
import StatusCard from '../components/StatusCard.vue';
import { fetchPoem, fetchQuote } from '../utils/api';

const loading = ref(true);
const errorMessage = ref('');
const quote = ref(null);
const poem = ref(null);

async function load() {
  loading.value = true;
  errorMessage.value = '';

  try {
    const [quoteResult, poemResult] = await Promise.all([fetchQuote(), fetchPoem('静夜思')]);
    quote.value = quoteResult;
    poem.value = poemResult;
  } catch (error) {
    errorMessage.value = error.message;
  } finally {
    loading.value = false;
  }
}

onMounted(load);
</script>

<template>
  <AppShell>
    <section class="hero-card">
      <div>
        <p class="eyebrow">Daily Reading</p>
        <h2>以诗启程，以史沉淀</h2>
        <p>
          首页聚合每日语录与精选诗词，用最短路径进入作品核心内容，方便演示项目首页的信息组织能力。
        </p>
      </div>
    </section>

    <StatusCard
      v-if="loading"
      title="正在装载首页内容"
      message="我正在请求每日语录和精选诗词。"
      kind="loading"
    />

    <StatusCard
      v-else-if="errorMessage"
      title="首页内容加载失败"
      :message="errorMessage"
      kind="error"
      button-text="重新加载"
      @action="load"
    />

    <div v-else class="grid-two">
      <article class="content-card quote-card">
        <p class="eyebrow">每日语录</p>
        <blockquote>{{ quote.text }}</blockquote>
        <footer>
          <span>{{ quote.author }}</span>
          <span>{{ quote.from }}</span>
        </footer>
      </article>

      <article class="content-card poem-preview-card">
        <p class="eyebrow">精选诗词</p>
        <h3>{{ poem.title }}</h3>
        <p class="meta">{{ poem.dynasty }} · {{ poem.authorName }}</p>
        <div class="poem-lines compact">
          <p v-for="line in poem.contentLines" :key="line">{{ line }}</p>
        </div>
        <p class="notes">{{ poem.notes }}</p>
      </article>
    </div>
  </AppShell>
</template>
