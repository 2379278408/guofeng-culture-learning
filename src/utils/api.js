const API_BASE = 'https://api.suol.cc/v1';

async function request(path, params = {}) {
  const query = new URLSearchParams(params);
  const url = `${API_BASE}/${path}.php${query.toString() ? `?${query.toString()}` : ''}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('远程接口请求失败，请稍后重试。');
  }

  const data = await response.json();
  return data;
}

function normalizeArray(value) {
  return Array.isArray(value) ? value : [];
}

export async function fetchQuote() {
  const data = await request('zs_yulu', { type: '经典' });
  return {
    text: data.text || '今日暂无语录。',
    author: data.author || '佚名',
    from: data.from || '语录集'
  };
}

export async function fetchPoem(keyword = '赠汪伦') {
  const data = await request('shici', { msg: keyword, n: 1 });
  return {
    title: data.title || keyword,
    dynasty: data.dynasty || '',
    authorName: data.author?.name || '未知作者',
    authorMeta: {
      birth: data.author?.birth || '',
      death: data.author?.death || '',
      description: normalizeArray(data.author?.description).join('\n')
    },
    contentLines: String(data.content || '').split('\\n').filter(Boolean),
    notes: data.notes || '暂无赏析。',
    tags: normalizeArray(data.tags),
    interpretations: normalizeArray(data.shiju_interpretation).map((item) => ({
      body: item.body || '',
      pinyin: item.pinyin || '',
      translate: item.translate || ''
    }))
  };
}

export async function fetchCharacter(char) {
  const data = await request('hanzi', { msg: char });
  const body = data.data || {};

  return {
    char,
    pinyin: normalizeArray(body['拼音']),
    audio: normalizeArray(body['读音'])[0] || '',
    meanings: normalizeArray(body['释义']).flat(),
    phrases: normalizeArray(body['组词']).flat(),
    radical: normalizeArray(body['部首']).join('、'),
    strokes: body['笔画'] || '',
    structure: body['结构'] || '',
    detail: body['更多'] || ''
  };
}

export async function fetchFestival() {
  const data = await request('festival');
  return {
    currentDate: data.current_date || '',
    todayFestivals: normalizeArray(data.today_festivals),
    nextFestival: data.next_festival || null
  };
}

export async function fetchLunar(date) {
  const data = await request('nongli', { date });
  return {
    nowTime: data.now_time || '',
    weekDay: data.week_day || '',
    lunarYear: data.lunar_year || '',
    lunarMonth: data.lunar_month || '',
    lunarDay: data.lunar_day || '',
    constellation: data.constellation || '',
    ganZhi: data.gan_zhi || {},
    almanac: data.almanac || {}
  };
}

export async function fetchHistoryToday() {
  const data = await request('lssdjt');
  return {
    time: data.time || '',
    events: normalizeArray(data.data)
  };
}
