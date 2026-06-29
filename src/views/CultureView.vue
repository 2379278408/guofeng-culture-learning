<script setup>
import { onMounted, ref } from 'vue';
import AppShell from '../components/AppShell.vue';
import StatusCard from '../components/StatusCard.vue';
import { fetchFestival, fetchHistoryToday, fetchLunar } from '../utils/api';

const loading = ref(true);
const festival = ref(null);
const lunar = ref(null);
const history = ref(null);
const errors = ref([]);

function todayString() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

async function load() {
  loading.value = true;
  errors.value = [];

  const results = await Promise.allSettled([
    fetchFestival(),
    fetchLunar(todayString()),
    fetchHistoryToday()
  ]);

  const [festivalResult, lunarResult, historyResult] = results;

  if (festivalResult.status === 'fulfilled') festival.value = festivalResult.value;
  else errors.value.push('纪念日数据暂时不可用。');

  if (lunarResult.status === 'fulfilled') lunar.value = lunarResult.value;
  else errors.value.push('农历黄历数据暂时不可用。');

  if (historyResult.status === 'fulfilled') history.value = historyResult.value;
  else errors.value.push('历史事件数据暂时不可用。');

  loading.value = false;
}

onMounted(load);
</script>

<template>
  <AppShell>
    <section class="section-head">
      <div>
        <p class="eyebrow">Culture Calendar</p>
        <h2>把节日、黄历和历史放进同一天</h2>
      </div>
    </section>

    <StatusCard
      v-if="loading"
      title="正在整理今日文化信息"
      message="我正在请求纪念日、农历黄历与历史事件数据。"
      kind="loading"
    />

    <div v-else class="culture-layout">
      <div v-if="errors.length" class="inline-alert">
        <p v-for="item in errors" :key="item">{{ item }}</p>
      </div>

      <div class="grid-two">
        <article class="content-card">
          <p class="eyebrow">今日纪念日</p>
          <template v-if="festival">
            <h3>{{ festival.currentDate }}</h3>
            <div v-if="festival.todayFestivals.length" class="festival-list">
              <article v-for="item in festival.todayFestivals" :key="item.name" class="mini-card">
                <strong>{{ item.name }}</strong>
                <span>{{ item.type }}</span>
                <p>{{ item.description }}</p>
              </article>
            </div>
            <StatusCard
              v-else
              title="今日暂无特别纪念日"
              message="可以继续查看下一个节日和历史事件。"
              kind="empty"
            />
          </template>
        </article>

        <article class="content-card">
          <p class="eyebrow">下一个节日</p>
          <template v-if="festival?.nextFestival">
            <h3>{{ festival.nextFestival.name }}</h3>
            <p class="meta">{{ festival.nextFestival.date }} · 还有 {{ festival.nextFestival.days_away }} 天</p>
            <p>{{ festival.nextFestival.description }}</p>
            <span class="tag">{{ festival.nextFestival.type }}</span>
          </template>
          <StatusCard
            v-else
            title="节日数据未返回"
            message="当前没有可显示的下一个节日信息。"
            kind="empty"
          />
        </article>
      </div>

      <div class="grid-two wide-gap">
        <article class="content-card">
          <p class="eyebrow">今日黄历</p>
          <template v-if="lunar">
            <h3>{{ lunar.lunarYear }} {{ lunar.lunarMonth }}{{ lunar.lunarDay }}</h3>
            <p class="meta">{{ lunar.weekDay }} · {{ lunar.constellation }}</p>
            <div class="almanac-grid">
              <div class="mini-card">
                <strong>干支</strong>
                <p>{{ lunar.ganZhi.year }}年 {{ lunar.ganZhi.month }}月 {{ lunar.ganZhi.day }}日</p>
              </div>
              <div
                v-for="(value, key) in lunar.almanac"
                :key="key"
                class="mini-card"
              >
                <strong>{{ key }}</strong>
                <p>{{ value }}</p>
              </div>
            </div>
          </template>
        </article>

        <article class="content-card">
          <p class="eyebrow">历史上的今天</p>
          <template v-if="history">
            <h3>{{ history.time }}</h3>
            <ul class="simple-list history-list">
              <li v-for="item in history.events" :key="item">{{ item }}</li>
            </ul>
          </template>
        </article>
      </div>
    </div>
  </AppShell>
</template>
