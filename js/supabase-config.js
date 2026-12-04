/* ============================================================
   CSE Rocks — Supabase Configuration & Full CRUD Helper
   ============================================================ */

const CSE_SUPABASE_CONFIG = {
  url: "https://lzsbzlwjpnevzugloiio.supabase.co",
  anonKey: "sb_publishable_IAo6F-xU7Oj5YHy3eRyWqw_FlEMTOFo",
  adminPin: "2626"
};

function isSupabaseConfigured() {
  return Boolean(
    CSE_SUPABASE_CONFIG.url &&
    CSE_SUPABASE_CONFIG.url.startsWith("https://") &&
    !CSE_SUPABASE_CONFIG.url.includes("YOUR_SUPABASE_PROJECT_URL") &&
    CSE_SUPABASE_CONFIG.anonKey &&
    !CSE_SUPABASE_CONFIG.anonKey.includes("YOUR_SUPABASE_ANON_KEY")
  );
}

async function sbSelect(table, orderBy = "created_at.desc") {
  if (!isSupabaseConfigured()) return null;
  const endpoint = `${CSE_SUPABASE_CONFIG.url}/rest/v1/${table}?select=*&order=${orderBy}`;
  const res = await fetch(endpoint, {
    headers: {
      apikey: CSE_SUPABASE_CONFIG.anonKey,
      Authorization: `Bearer ${CSE_SUPABASE_CONFIG.anonKey}`
    }
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(errText || `Failed to load ${table}`);
  }
  return await res.json();
}

async function sbInsert(table, payload) {
  if (!isSupabaseConfigured()) throw new Error("Supabase URL/Key সেট করা হয়নি");
  const endpoint = `${CSE_SUPABASE_CONFIG.url}/rest/v1/${table}`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      apikey: CSE_SUPABASE_CONFIG.anonKey,
      Authorization: `Bearer ${CSE_SUPABASE_CONFIG.anonKey}`,
      "Content-Type": "application/json",
      Prefer: "return=representation"
    },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(errText || `Failed to insert into ${table}`);
  }
  return await res.json();
}

async function sbUpdate(table, id, payload) {
  if (!isSupabaseConfigured()) throw new Error("Supabase URL/Key সেট করা হয়নি");
  const endpoint = `${CSE_SUPABASE_CONFIG.url}/rest/v1/${table}?id=eq.${encodeURIComponent(id)}`;
  const res = await fetch(endpoint, {
    method: "PATCH",
    headers: {
      apikey: CSE_SUPABASE_CONFIG.anonKey,
      Authorization: `Bearer ${CSE_SUPABASE_CONFIG.anonKey}`,
      "Content-Type": "application/json",
      Prefer: "return=representation"
    },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(errText || `Failed to update ${table}`);
  }
  return await res.json();
}

async function sbDelete(table, id) {
  if (!isSupabaseConfigured()) throw new Error("Supabase URL/Key সেট করা হয়নি");
  const endpoint = `${CSE_SUPABASE_CONFIG.url}/rest/v1/${table}?id=eq.${encodeURIComponent(id)}`;
  const res = await fetch(endpoint, {
    method: "DELETE",
    headers: {
      apikey: CSE_SUPABASE_CONFIG.anonKey,
      Authorization: `Bearer ${CSE_SUPABASE_CONFIG.anonKey}`
    }
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(errText || `Failed to delete from ${table}`);
  }
  return true;
}