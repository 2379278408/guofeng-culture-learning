const USERS_KEY = 'guofeng-users';
const SESSION_KEY = 'guofeng-session';

function readJson(key, fallback) {
  const value = window.localStorage.getItem(key);
  if (!value) return fallback;

  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function getUsers() {
  return readJson(USERS_KEY, []);
}

export function getSession() {
  return readJson(SESSION_KEY, null);
}

export function registerUser({ username, password, nickname }) {
  const users = getUsers();
  const exists = users.some((user) => user.username === username);

  if (exists) {
    throw new Error('该用户名已存在，请更换后重试。');
  }

  const nextUser = {
    username,
    password,
    nickname,
    createdAt: new Date().toISOString()
  };

  users.push(nextUser);
  writeJson(USERS_KEY, users);

  return nextUser;
}

export function loginUser({ username, password }) {
  const users = getUsers();
  const matched = users.find((user) => user.username === username && user.password === password);

  if (!matched) {
    throw new Error('账号或密码错误，请重新输入。');
  }

  const session = {
    username: matched.username,
    nickname: matched.nickname
  };

  writeJson(SESSION_KEY, session);
  return session;
}

export function logoutUser() {
  window.localStorage.removeItem(SESSION_KEY);
}
