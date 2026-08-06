import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { supabase } from '../config/supabase.js';
import { env } from '../config/env.js';
import { appendAuditEntry } from '../services/hashChain.service.js';

const hashRefreshToken = (token) => {
  return crypto.createHash('sha256').update(token).digest('hex');
};

const generateTokens = (user) => {
  const payload = {
    sub: user.id,
    email: user.email,
    role: user.role,
  };

  const accessToken = jwt.sign(payload, env.JWT_ACCESS_SECRET, {
    expiresIn: env.JWT_ACCESS_EXPIRY,
  });

  const refreshToken = crypto.randomBytes(40).toString('hex');
  return { accessToken, refreshToken };
};

// 1. Register
export const register = async (req, res, next) => {
  try {
    const { email, password, fullName, role } = req.body;

    // Check if email already exists
    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .eq('email', email.toLowerCase())
      .single();

    if (existingUser) {
      return res.status(409).json({
        error: {
          message: 'An account with this email address already exists.',
          code: 'EMAIL_EXISTS',
        },
      });
    }

    // Hash password with bcrypt cost 12
    const passwordHash = await bcrypt.hash(password, 12);

    // Insert user into Supabase
    const { data: newUser, error: userErr } = await supabase
      .from('users')
      .insert({
        email: email.toLowerCase(),
        password_hash: passwordHash,
        full_name: fullName || null,
        role: role || 'employee',
      })
      .select('id, email, full_name, role, created_at')
      .single();

    if (userErr) {
      throw new Error(`Failed to create user record: ${userErr.message}`);
    }

    // Generate Tokens
    const { accessToken, refreshToken } = generateTokens(newUser);
    const refreshTokenHash = hashRefreshToken(refreshToken);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

    // Store Hashed Refresh Token in database
    await supabase.from('refresh_tokens').insert({
      user_id: newUser.id,
      token_hash: refreshTokenHash,
      expires_at: expiresAt,
      revoked: false,
    });

    // Write to Audit Log
    await appendAuditEntry('register', newUser.id, { email: newUser.email, role: newUser.role });

    return res.status(201).json({
      user: newUser,
      token: accessToken,
      refreshToken,
    });
  } catch (err) {
    next(err);
  }
};

// 2. Login
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const { data: user, error: userErr } = await supabase
      .from('users')
      .select('id, email, password_hash, full_name, role, created_at')
      .eq('email', email.toLowerCase())
      .single();

    if (userErr || !user) {
      await appendAuditEntry('login_failed', null, { attemptedEmail: email });
      return res.status(401).json({
        error: {
          message: 'Invalid email or password credentials.',
          code: 'INVALID_CREDENTIALS',
        },
      });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      await appendAuditEntry('login_failed', user.id, { attemptedEmail: email });
      return res.status(401).json({
        error: {
          message: 'Invalid email or password credentials.',
          code: 'INVALID_CREDENTIALS',
        },
      });
    }

    // Tokens
    const { accessToken, refreshToken } = generateTokens(user);
    const refreshTokenHash = hashRefreshToken(refreshToken);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

    await supabase.from('refresh_tokens').insert({
      user_id: user.id,
      token_hash: refreshTokenHash,
      expires_at: expiresAt,
      revoked: false,
    });

    await appendAuditEntry('login', user.id, { email: user.email, role: user.role });

    const safeUser = {
      id: user.id,
      email: user.email,
      full_name: user.full_name,
      role: user.role,
      created_at: user.created_at,
    };

    return res.status(200).json({
      user: safeUser,
      token: accessToken,
      refreshToken,
    });
  } catch (err) {
    next(err);
  }
};

// 3. Refresh Token Rotation
export const refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    const tokenHash = hashRefreshToken(refreshToken);

    // Find active token in database
    const { data: existingToken, error: tokenErr } = await supabase
      .from('refresh_tokens')
      .select('id, user_id, expires_at, revoked')
      .eq('token_hash', tokenHash)
      .single();

    if (tokenErr || !existingToken || existingToken.revoked || new Date(existingToken.expires_at) < new Date()) {
      return res.status(401).json({
        error: {
          message: 'Refresh token is invalid, revoked, or expired. Please re-authenticate.',
          code: 'INVALID_REFRESH_TOKEN',
        },
      });
    }

    // Revoke old refresh token
    await supabase.from('refresh_tokens').update({ revoked: true }).eq('id', existingToken.id);

    // Fetch user details
    const { data: user } = await supabase
      .from('users')
      .select('id, email, full_name, role')
      .eq('id', existingToken.user_id)
      .single();

    if (!user) {
      return res.status(401).json({
        error: {
          message: 'Associated user account no longer exists.',
          code: 'USER_NOT_FOUND',
        },
      });
    }

    // Issue new pair (Rotation)
    const { accessToken, refreshToken: newRefreshToken } = generateTokens(user);
    const newHash = hashRefreshToken(newRefreshToken);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

    await supabase.from('refresh_tokens').insert({
      user_id: user.id,
      token_hash: newHash,
      expires_at: expiresAt,
      revoked: false,
    });

    return res.status(200).json({
      token: accessToken,
      refreshToken: newRefreshToken,
      user,
    });
  } catch (err) {
    next(err);
  }
};

// 4. Logout
export const logout = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (refreshToken) {
      const tokenHash = hashRefreshToken(refreshToken);
      await supabase.from('refresh_tokens').update({ revoked: true }).eq('token_hash', tokenHash);
    }
    return res.status(200).json({ status: 'ok', message: 'Logged out successfully.' });
  } catch (err) {
    next(err);
  }
};

// 5. Me Profile
export const getMe = async (req, res, next) => {
  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('id, email, full_name, role, created_at')
      .eq('id', req.user.id)
      .single();

    if (error || !user) {
      return res.status(404).json({
        error: {
          message: 'User profile not found.',
          code: 'USER_NOT_FOUND',
        },
      });
    }

    return res.status(200).json({ user });
  } catch (err) {
    next(err);
  }
};
