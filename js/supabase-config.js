// ==========================================
// SUPABASE CONFIGURATION
// ==========================================

const SUPABASE_URL = "https://dnjydlothpbqubgpqxmz.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_OMqUMDru8Npxl2ghS_iI6g_25cVeYBo";

// Supabase ক্লায়েন্ট তৈরি করা
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// গ্লোবালি অ্যাক্সেস করার জন্য window অবজেক্টে অ্যাসাইন করা
window.db = supabaseClient;

console.log("Supabase Client Initialized Successfully!");