
// Fake API - JS
async function fakeApi(requestBody) {
  try {
    const users = await fetch('./users.json').then(res => res.json());
    const response = await fetch('./noactivate.json').then(res => res.json());

    let data;
    try { data = JSON.parse(requestBody); } catch { data = {}; }
    const user_id = data.id_wormate ?? null;

    if (user_id !== null && users[user_id]) {
      return { ...response, ...users[user_id] };
    } else { return response; }
  } catch (err) {
    return { error: "Bir hata oluştu", detail: err.message };
  }
}
