// استدعاء مكتبة Supabase عبر الـ CDN
const SUPABASE_URL = 'ضع_رابط_المشروع_هنا';
const SUPABASE_KEY = 'ضع_مفتاح_ANON_KEY_هنا';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);