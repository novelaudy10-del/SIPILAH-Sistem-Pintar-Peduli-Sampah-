// Vercel Serverless Function: Public Cloud DB Configuration from Environment Variables
module.exports = (req, res) => {
  if (process.env.SIPILAH_CLOUD_ENABLED !== 'true') return res.status(200).json({connected:false});
  // Only expose a public client key when the deployment explicitly enables the demo.
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate');

  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseKey = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

  res.status(200).json({
    connected: Boolean(supabaseUrl && supabaseKey),
    SUPABASE_URL: supabaseUrl,
    SUPABASE_ANON_KEY: supabaseKey,
    environment: process.env.VERCEL_ENV || 'production'
  });
};
