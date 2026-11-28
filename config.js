// config.js
const supabaseUrl = 'https://oypmsqhcbyhiairaorbz.supabase.co'; // Burayı paneldeki URL ile değiştir
const supabaseKey = 'sb_publishable__Bt5d6Oh3monEWjfvWz0rA_j1_2D94i'; // Buraya kopyaladığın Publishable Key'i yapıştır

// Supabase istemcisini başlatıyoruz
const _supabase = supabase.createClient(supabaseUrl, supabaseKey);

