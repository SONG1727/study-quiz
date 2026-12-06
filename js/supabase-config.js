(function (root) {
  'use strict';

  var StudyApp = (root.StudyApp = root.StudyApp || {});

  // 在下方填入你的 Supabase 项目 URL 与 Publishable (Anon) Key
  // 可在 Supabase Dashboard -> Project Settings -> API 获取
  StudyApp.SupabaseConfig = {
    url: 'https://tnjkywjvvvxysjbmmaee.supabase.co',
    anonKey: 'sb_publishable_KhPQ2x87yAwHDgGp2fyIzg_vWCkBNEZ'
  };
})(typeof window !== 'undefined' ? window : globalThis);
