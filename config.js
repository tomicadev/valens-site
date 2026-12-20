window.VALENS_CONFIG = {
  SUPABASE_URL: 'https://lkkijojnuqnrjyqrqgnd.supabase.co',
  // Anon/publishable key — public by design (RLS restricts it to insert-only).
  // Do NOT paste the service_role key here.
  SUPABASE_ANON_KEY: 'sb_publishable_87Ep9b-kVtnIF7mhJaBSSA_SMjtKG8g',
  // Fixed display rate for the merch checkout (owner-tunable). Prices show in €;
  // the checkout total also prints the RSD equivalent for the COD courier.
  EUR_TO_RSD: 117.5,
  // Merch is announced but not orderable yet. With this false the product cards
  // keep the "Coming soon" ribbon and the price, but there is no size picker, no
  // cart and no checkout. Flip to true to turn ordering back on; also put
  // store.html's offer availability back to schema.org/PreOrder when you do.
  MERCH_ORDERING: false,
};
