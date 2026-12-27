// Facebook only returns people to https addresses. This passes its reply to the
// app on this computer. The destination is fixed, and only these fields are sent.
const from = new URLSearchParams(location.search), to = new URLSearchParams();
for (const k of ['code', 'state', 'error', 'error_description', 'error_message']) if (from.has(k)) to.set(k, from.get(k));
if (to.has('state')) location.replace(`http://localhost:4870/oauth/meta/callback?${to}`);
else document.getElementById('message').textContent = 'There is nothing to do here. Open Creator Upload Studio and click Connect.';
