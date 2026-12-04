const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/tasks';
async function parseResponse(res, fallbackMessage) {
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.message || fallbackMessage);
  }
  return res.json();
}

export async function getTasks({ status = 'all', search = '' } = {}, signal) {
  const params = new URLSearchParams();
  if (status && status !== 'all') params.set('status', status);
  if (search.trim()) params.set('search', search.trim());

  const query = params.toString();
  const url = query ? `${API_URL}?${query}` : API_URL;

  const res = await fetch(url, { signal });
  return parseResponse(res, 'تعذر جلب المهام من الخادم');
}

export async function createTask(title) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  return parseResponse(res, 'تعذر إضافة المهمة');
}

export async function updateTask(id, updates) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  return parseResponse(res, 'تعذر تحديث المهمة');
}

export async function deleteTask(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  return parseResponse(res, 'تعذر حذف المهمة');
}