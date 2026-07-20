# Google OAuth 2.0 Credentials

These credentials are used for Google Sign-In on the website and are configured in the Supabase Dashboard under Authentication -> Providers -> Google.

### Credentials
- **Client ID**: `[REDACTED - store in .env.local as GOOGLE_CLIENT_ID]`
- **Client Secret**: `[REDACTED - store in .env.local as GOOGLE_CLIENT_SECRET]`

### Configuration Details
- **Authorized JavaScript origins**: 
  - `http://localhost:3004`
  - `https://www.vigilantitsolution.com`
- **Authorized redirect URIs**: 
  - `https://ikdgdefpnvbwlqtkhzhc.supabase.co/auth/v1/callback`
