// =====================================
// IRON CREST — SUPABASE CONFIGURATION
// =====================================

const SUPABASE_URL = "https://trfniufgcqgankipchqo.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_iX2bs8-MDyMK98RCJ3TGnA_9gIOUZ3k";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);