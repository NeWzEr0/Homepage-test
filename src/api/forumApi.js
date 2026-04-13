const BASE_URL = 'https://forum-api.dicoding.dev/v1';
const ACCESS_TOKEN_KEY = 'accessToken';

const request = async (url, options = {}) => {
  try {
    return await fetch(url, options);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('Gagal terhubung ke API (jaringan/CORS)');
    }

    throw error;
  }
};

const parseResponse = async (response) => {
  const responseText = await response.text();
  let responseJson = null;

  try {
    responseJson = responseText ? JSON.parse(responseText) : null;
  } catch {
    responseJson = null;
  }

  if (!response.ok) {
    if (responseJson && responseJson.message) {
      throw new Error(responseJson.message);
    }

    throw new Error(`HTTP ${response.status} ${response.statusText}`);
  }

  if (!responseJson || responseJson.status !== 'success') {
    throw new Error(responseJson.message || 'Terjadi kegagalan pada server');
  }

  return responseJson.data;
};

const fetchWithAuth = async (url, options = {}) => {
  const token = getAccessToken();

  const response = await request(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });

  return parseResponse(response);
};

const postJson = (body) => ({
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(body),
});

const getAccessToken = () => localStorage.getItem(ACCESS_TOKEN_KEY);

const putAccessToken = (token) => {
  localStorage.setItem(ACCESS_TOKEN_KEY, token);
};

const clearAccessToken = () => {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
};

const register = async ({ name, email, password }) => {
  const response = await request(`${BASE_URL}/register`, postJson({
    name,
    email,
    password,
  }));

  return parseResponse(response);
};

const login = async ({ email, password }) => {
  const response = await request(`${BASE_URL}/login`, postJson({ email, password }));
  const data = await parseResponse(response);

  return data.accessToken || data.token;
};

const getOwnProfile = async () => {
  const data = await fetchWithAuth(`${BASE_URL}/users/me`);

  return data.user;
};

const getUsers = async () => {
  const response = await request(`${BASE_URL}/users`);
  const data = await parseResponse(response);

  return data.users;
};

const getThreads = async () => {
  const response = await request(`${BASE_URL}/threads`);
  const data = await parseResponse(response);

  return data.threads;
};

const getThreadDetail = async (threadId) => {
  const response = await request(`${BASE_URL}/threads/${threadId}`);
  const data = await parseResponse(response);

  return data.detailThread;
};

const createThread = async ({ title, body, category }) => {
  const data = await fetchWithAuth(
    `${BASE_URL}/threads`,
    postJson({ title, body, category }),
  );

  return data.thread;
};

const createComment = async ({ threadId, content }) => {
  const data = await fetchWithAuth(
    `${BASE_URL}/threads/${threadId}/comments`,
    postJson({ content }),
  );

  return data.comment;
};

const upVoteThread = async (threadId) => fetchWithAuth(
  `${BASE_URL}/threads/${threadId}/up-vote`,
  { method: 'POST' },
);

const downVoteThread = async (threadId) => fetchWithAuth(
  `${BASE_URL}/threads/${threadId}/down-vote`,
  { method: 'POST' },
);

const neutralVoteThread = async (threadId) => fetchWithAuth(
  `${BASE_URL}/threads/${threadId}/neutral-vote`,
  { method: 'POST' },
);

const upVoteComment = async (threadId, commentId) => fetchWithAuth(
  `${BASE_URL}/threads/${threadId}/comments/${commentId}/up-vote`,
  { method: 'POST' },
);

const downVoteComment = async (threadId, commentId) => fetchWithAuth(
  `${BASE_URL}/threads/${threadId}/comments/${commentId}/down-vote`,
  { method: 'POST' },
);

const neutralVoteComment = async (threadId, commentId) => fetchWithAuth(
  `${BASE_URL}/threads/${threadId}/comments/${commentId}/neutral-vote`,
  { method: 'POST' },
);

const getLeaderboards = async () => {
  const response = await request(`${BASE_URL}/leaderboards`);
  const data = await parseResponse(response);

  return data.leaderboards;
};

export {
  getAccessToken,
  putAccessToken,
  clearAccessToken,
  register,
  login,
  getOwnProfile,
  getUsers,
  getThreads,
  getThreadDetail,
  createThread,
  createComment,
  upVoteThread,
  downVoteThread,
  neutralVoteThread,
  upVoteComment,
  downVoteComment,
  neutralVoteComment,
  getLeaderboards,
};
