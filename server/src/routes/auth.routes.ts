import { Router, Request, Response } from 'express';
import { hashPassword, verifyPassword, signToken, verifyToken } from '../utils/auth.js';
import {
  createUser,
  findUserByEmail,
  findUserById,
  normalizeEmail,
  toPublicUser,
} from '../utils/userStore.js';

export const authRouter = Router();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getFrontendUrl(): string {
  return (process.env.FRONTEND_URL || 'http://localhost:3000').replace(/\/$/, '');
}

function getProviderStatus() {
  return {
    google: Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET),
    github: Boolean(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET),
  };
}

// GET /api/auth/providers — check which OAuth providers are configured
authRouter.get('/providers', (_req: Request, res: Response) => {
  res.status(200).json(getProviderStatus());
});

// POST /api/auth/register — create a real user account
authRouter.post('/register', async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body ?? {};

    if (typeof name !== 'string' || name.trim().length < 2) {
      res.status(400).json({ error: 'Please enter your full name (at least 2 characters).' });
      return;
    }

    if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    if (typeof password !== 'string' || password.length < 6) {
      res.status(400).json({ error: 'Password must be at least 6 characters long.' });
      return;
    }

    const normalized = normalizeEmail(email);
    const existing = await findUserByEmail(normalized);
    if (existing) {
      res.status(409).json({
        error: 'An account with this email already exists. Please sign in instead.',
      });
      return;
    }

    const passwordHash = hashPassword(password);
    const user = await createUser({
      name: name.trim(),
      email: normalized,
      passwordHash,
      provider: 'email',
    });

    const token = signToken(user);
    res.status(201).json({ token, user: toPublicUser(user) });
  } catch (err) {
    console.error('[Auth Register Error]', err);
    res.status(500).json({ error: 'Could not create account. Please try again.' });
  }
});

// POST /api/auth/login — verify credentials and issue JWT
authRouter.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body ?? {};

    if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    if (typeof password !== 'string' || password.length === 0) {
      res.status(400).json({ error: 'Please enter your password.' });
      return;
    }

    const user = await findUserByEmail(email);
    if (!user || !user.passwordHash) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const valid = verifyPassword(password, user.passwordHash);
    if (!valid) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const token = signToken(user);
    res.status(200).json({ token, user: toPublicUser(user) });
  } catch (err) {
    console.error('[Auth Login Error]', err);
    res.status(500).json({ error: 'Sign in failed. Please try again.' });
  }
});

// GET /api/auth/me — validate Bearer token and return current user
authRouter.get('/me', async (req: Request, res: Response) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Not authenticated.' });
      return;
    }

    const token = authHeader.slice(7).trim();
    const payload = verifyToken(token);
    if (!payload) {
      res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
      return;
    }

    const user = await findUserById(payload.sub);
    if (!user) {
      res.status(401).json({ error: 'Account no longer exists.' });
      return;
    }

    res.status(200).json({ user: toPublicUser(user) });
  } catch (err) {
    console.error('[Auth Me Error]', err);
    res.status(500).json({ error: 'Failed to verify session.' });
  }
});

// POST /api/auth/logout
authRouter.post('/logout', (_req: Request, res: Response) => {
  res.status(200).json({ ok: true });
});

// GET /api/auth/oauth/:provider — initiate real OAuth redirect (if configured)
authRouter.get('/oauth/:provider', (req: Request, res: Response) => {
  const provider = req.params.provider;
  const serverBaseUrl = `${req.protocol}://${req.get('host')}`;
  const redirectUri = `${serverBaseUrl}/api/auth/oauth/${provider}/callback`;

  if (provider === 'google') {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    if (!clientId || !clientSecret) {
      res.status(501).json({
        error:
          'Google OAuth is not configured yet. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to server/.env, or sign in with Email & Password.',
      });
      return;
    }

    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: 'code',
      scope: 'openid email profile',
      prompt: 'select_account',
    });
    res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
    return;
  }

  if (provider === 'github') {
    const clientId = process.env.GITHUB_CLIENT_ID;
    const clientSecret = process.env.GITHUB_CLIENT_SECRET;
    if (!clientId || !clientSecret) {
      res.status(501).json({
        error:
          'GitHub OAuth is not configured yet. Add GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET to server/.env, or sign in with Email & Password.',
      });
      return;
    }

    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      scope: 'read:user user:email',
    });
    res.redirect(`https://github.com/login/oauth/authorize?${params.toString()}`);
    return;
  }

  res.status(400).json({ error: 'Unsupported OAuth provider.' });
});

// GET /api/auth/oauth/:provider/callback — complete real OAuth 2.0 exchange
authRouter.get('/oauth/:provider/callback', async (req: Request, res: Response) => {
  const provider = req.params.provider;
  const code = typeof req.query.code === 'string' ? req.query.code : '';
  const frontendUrl = getFrontendUrl();
  const serverBaseUrl = `${req.protocol}://${req.get('host')}`;
  const redirectUri = `${serverBaseUrl}/api/auth/oauth/${provider}/callback`;

  if (!code) {
    res.redirect(`${frontendUrl}/?auth_error=${encodeURIComponent('OAuth authorization was cancelled.')}`);
    return;
  }

  try {
    let profile: { email: string; name: string; avatar?: string } | null = null;

    if (provider === 'google') {
      const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          code,
          client_id: process.env.GOOGLE_CLIENT_ID || '',
          client_secret: process.env.GOOGLE_CLIENT_SECRET || '',
          redirect_uri: redirectUri,
          grant_type: 'authorization_code',
        }),
      });
      const tokenData = (await tokenRes.json()) as { access_token?: string };
      if (!tokenData.access_token) throw new Error('Failed to get Google access token.');

      const userRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
        headers: { Authorization: `Bearer ${tokenData.access_token}` },
      });
      const userData = (await userRes.json()) as { email?: string; name?: string; picture?: string };
      if (!userData.email) throw new Error('Could not retrieve email from Google.');

      profile = {
        email: userData.email,
        name: userData.name || userData.email.split('@')[0],
        avatar: userData.picture,
      };
    } else if (provider === 'github') {
      const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          client_id: process.env.GITHUB_CLIENT_ID || '',
          client_secret: process.env.GITHUB_CLIENT_SECRET || '',
          code,
          redirect_uri: redirectUri,
        }),
      });
      const tokenData = (await tokenRes.json()) as { access_token?: string };
      if (!tokenData.access_token) throw new Error('Failed to get GitHub access token.');

      const userRes = await fetch('https://api.github.com/user', {
        headers: {
          Authorization: `Bearer ${tokenData.access_token}`,
          Accept: 'application/vnd.github+json',
        },
      });
      const userData = (await userRes.json()) as {
        login?: string;
        name?: string;
        email?: string | null;
        avatar_url?: string;
      };

      let email = userData.email || '';
      if (!email) {
        const emailRes = await fetch('https://api.github.com/user/emails', {
          headers: {
            Authorization: `Bearer ${tokenData.access_token}`,
            Accept: 'application/vnd.github+json',
          },
        });
        const emails = (await emailRes.json()) as Array<{ email: string; primary: boolean; verified: boolean }>;
        email =
          emails.find((e) => e.primary && e.verified)?.email ||
          emails.find((e) => e.verified)?.email ||
          '';
      }
      if (!email) throw new Error('Could not retrieve a verified email from GitHub.');

      profile = {
        email,
        name: userData.name || userData.login || email.split('@')[0],
        avatar: userData.avatar_url,
      };
    }

    if (!profile) {
      res.redirect(`${frontendUrl}/?auth_error=${encodeURIComponent('Unsupported OAuth provider.')}`);
      return;
    }

    let user = await findUserByEmail(profile.email);
    if (!user) {
      user = await createUser({
        name: profile.name,
        email: profile.email,
        passwordHash: null,
        provider: provider as 'google' | 'github',
        avatar: profile.avatar,
      });
    }

    const token = signToken(user);
    res.redirect(`${frontendUrl}/?auth_token=${encodeURIComponent(token)}`);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'OAuth login failed.';
    res.redirect(`${frontendUrl}/?auth_error=${encodeURIComponent(message)}`);
  }
});
