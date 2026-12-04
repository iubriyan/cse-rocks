/* ============================================================
   CSE Rocks — Supabase Configuration & Simple REST Helper
   ============================================================ */

const CSE_SUPABASE_CONFIG = {
  url: "https://lzsbzlwjpnevzugloiio.supabase.co",      // যেমন: "https://abcd1234.supabase.co"
  anonKey: "sb_publishable_IAo6F-xU7Oj5YHy3eRyWqw_FlEMTOFo",    // তোমার Supabase anon public key
  adminPin: "2626"                      // মোবাইল Admin প্যানেলে ঢোকার PIN
};

function isSupabaseConfigured() {
  return (
    CSE_SUPABASE_CONFIG.url &&
    !CSE_SUPABASE_CONFIG.url.includes("https://lzsbzlwjpnevzugloiio.supabase.co") &&
    CSE_SUPABASE_CONFIG.anonKey &&
    !CSE_SUPABASE_CONFIG.anonKey.includes("sb_publishable_IAo6F-xU7Oj5YHy3eRyWqw_FlEMTOFo")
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
  if (!res.ok) throw new Error(`Failed to load ${table}`);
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