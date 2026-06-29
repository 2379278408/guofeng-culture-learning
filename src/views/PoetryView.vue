<script setup>
import { computed, onMounted, ref } from 'vue';
import AppShell from '../components/AppShell.vue';
import StatusCard from '../components/StatusCard.vue';
import { fetchCharacter, fetchPoem } from '../utils/api';

const keyword = ref('赠汪伦');
const poem = ref(null);
const character = ref(null);
const poemLoading = ref(true);
const poemError = ref('');
const characterLoading = ref(false);
const characterError = ref('');
const selectedChar = ref('');

const clickableChars = computed(() => {
  if (!poem.value) return [];

  return poem.value.contentLines.map((line) =>
    Array.from(line).map((char) => ({
      char,
      clickable: /[\u4e00-\u9fa5]/.test(char)
    }))
  );
});

async function loadPoem(nextKeyword = keyword.value) {
  if (!nextKeyword.trim()) {
    poemError.value = '请输入诗词名称后再查询。';
    return;
  }

  poemLoading.value = true;
  poemError.value = '';

  try {
    poem.value = await fetchPoem(nextKeyword.trim());
    if (poem.value.contentLines[0]) {
      const firstChar = Array.from(poem.value.contentLines.join('')).find((char) => /[\u4e00-\u9fa5]/.test(char));
      if (firstChar) {
        await loadCharacter(firstChar);
      }
    }
  } catch (error) {
    poemError.value = error.message;
  } finally {
    poemLoading.value = false;
  }
}

async function loadCharacter(char) {
  if (!/[\u4e00-\u9fa5]/.test(char)) return;

  selectedChar.value = char;
  characterLoading.value = true;
  characterError.value = '';

  try {
    character.value = await fetchCharacter(char);
  } catch (error) {
    character.value = null;
    characterError.value = error.message || '当前汉字暂无详细释义。';
  } finally {
    characterLoading.value = false;
  }
}

onMounted(() => loadPoem());
</script>

<template>
  <AppShell>
    <section class="section-head">
      <div>
        <p class="eyebrow">Poetry Studio</p>
        <h2>诗词与汉字联动学习</h2>
      </div>
      <form class="search-form" @submit.prevent="loadPoem()">
        <input v-model="keyword" type="text" placeholder="输入诗词名称，例如：静夜思" />
        <button class="primary-button" type="submit">查询诗词</button>
      </form>
    </section>

    <div class="grid-two detail-layout">
      <section class="content-card main-study-card">
        <StatusCard
          v-if="poemLoading"
          title="正在搜索诗词"
          message="我正在请求诗词正文与解析。"
          kind="loading"
        />
        <StatusCard
          v-else-if="poemError"
          title="诗词加载失败"
          :message="poemError"
          kind="error"
          button-text="重试"
          @action="loadPoem()"
        />
        <template v-else>
          <p class="eyebrow">作品详情</p>
          <h3>{{ poem.title }}</h3>
          <p class="meta">{{ poem.dynasty }} · {{ poem.authorName }}</p>
          <div class="poem-lines interactive">
            <p v-for="(line, lineIndex) in clickableChars" :key="lineIndex">
              <button
                v-for="item in line"
                :key="`${lineIndex}-${item.char}`"
                type="button"
                :class="['char-chip', { active: selectedChar === item.char }]"
                :disabled="!item.clickable"
                @click="loadCharacter(item.char)"
              >
                {{ item.char }}
              </button>
            </p>
          </div>
          <div class="info-block">
            <h4>作品赏析</h4>
            <p>{{ poem.notes }}</p>
          </div>
          <div class="info-block">
            <h4>逐句解读</h4>
            <article v-for="item in poem.interpretations" :key="item.body" class="interpretation-item">
              <strong>{{ item.body }}</strong>
              <span>{{ item.pinyin }}</span>
              <p>{{ item.translate }}</p>
            </article>
          </div>
        </template>
      </section>

      <aside class="content-card character-card">
        <p class="eyebrow">字义查询</p>
        <StatusCard
          v-if="characterLoading"
          title="正在查询汉字"
          message="我正在请求该汉字的拼音、释义与组词。"
          kind="loading"
        />
        <StatusCard
          v-else-if="characterError"
          title="汉字释义暂不可用"
          :message="characterError"
          kind="empty"
        />
        <template v-else-if="character">
          <h3 class="character-title">{{ character.char }}</h3>
          <p class="meta">{{ character.pinyin.join(' / ') || '暂无拼音' }}</p>
          <div class="tag-row">
            <span class="tag">部首 {{ character.radical || '未知' }}</span>
            <span class="tag">笔画 {{ character.strokes || '未知' }}</span>
            <span class="tag">结构 {{ character.structure || '未知' }}</span>
          </div>
          <div class="info-block">
            <h4>释义</h4>
            <ul class="simple-list">
              <li v-for="item in character.meanings" :key="item">{{ item }}</li>
            </ul>
          </div>
          <div class="info-block">
            <h4>组词</h4>
            <div class="tag-row">
              <span v-for="item in character.phrases.slice(0, 10)" :key="item" class="tag subtle">{{ item }}</span>
            </div>
          </div>
          <p class="notes">{{ character.detail }}</p>
        </template>
        <StatusCard
          v-else
          title="请选择正文中的汉字"
          message="点击左侧诗词正文中的任意汉字，即可查看详细释义。"
          kind="empty"
        />
      </aside>
    </div>
  </AppShell>
</template>
