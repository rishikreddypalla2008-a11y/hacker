import app from './app.js';
import { env } from './config/env.js';

const PORT = env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 SafeEyeAI Express Security Gateway active on port ${PORT}`);
  console.log(`🔒 Supabase URL: ${env.SUPABASE_URL}`);
  console.log(`🌐 CORS Allowed Origin: ${env.CORS_ORIGIN}`);
});
