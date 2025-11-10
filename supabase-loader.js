// supabase-loader.js
// Only used by auth.html — does NOT conflict with dashboard.html
(() => {
  const SUPABASE_URL = 'https://mtewdsygnbrewywqmykf.supabase.co';
  const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im10ZXdkc3lnbmJyZXd5d3FteWtmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIxMzU5NDYsImV4cCI6MjA3NzcxMTk0Nn0.MZzfzf5sPSjS-9kaq4tNn1t2mHARFGFE_RmDg7mRDdY';
  
  // Prevent double-loading if dashboard already loaded it
  if (window.supabaseClient) {
    console.log('%c[Supabase] Already loaded by dashboard', 'color:#10b981');
    document.dispatchEvent(new Event('supabase:ready'));
    return;
  }
  
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
  script.async = false;
  
  script.onload = () => {
    console.log('%c[Supabase] CDN loaded (auth.html)', 'color:#10b981');
    
    const check = setInterval(() => {
      if (window.supabase) {
        clearInterval(check);
        window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        console.log('%c[Supabase] Client ready → window.supabaseClient', 'color:#10b981');
        document.dispatchEvent(new Event('supabase:ready'));
      }
    }, 50);
    
    setTimeout(() => {
      if (!window.supabaseClient) {
        console.error('%c[Supabase] Init failed', 'color:#ef4444');
      }
    }, 5000);
  };
  
  script.onerror = () => {
    console.error('%c[Supabase] CDN failed', 'color:#ef4444');
  };
  
  document.head.appendChild(script);
})();