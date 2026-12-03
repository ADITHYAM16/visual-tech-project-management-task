import { supabase } from '../lib/supabase';

const SESSION_KEY = 'vt_user';

export const authService = {
  async login(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { success: false, message: error.message };

    // Fetch the user profile row to get role, employee_id, etc.
    const { data: profile, error: profileError } = await supabase
      .from('users')
      .select('id, full_name, email, role, employee_id, profile_image, account_status')
      .eq('id', data.user.id)
      .single();

    if (profileError || !profile) {
      await supabase.auth.signOut();
      return { success: false, message: 'User profile not found. Contact your administrator.' };
    }

    if (profile.account_status === 'inactive') {
      await supabase.auth.signOut();
      return { success: false, message: 'Your account is inactive. Contact your administrator.' };
    }

    const safeUser = {
      id: profile.id,
      full_name: profile.full_name,
      email: profile.email,
      role: profile.role,
      employee_id: profile.employee_id,
      profile_image: profile.profile_image,
    };

    localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
    return { success: true, user: safeUser };
  },

  async logout() {
    await supabase.auth.signOut();
    localStorage.removeItem(SESSION_KEY);
  },

  getCurrentUser() {
    try {
      const data = localStorage.getItem(SESSION_KEY);
      return data ? JSON.parse(data) : null;
    } catch { return null; }
  },

  // Called on app init to restore session from Supabase and re-sync profile
  async restoreSession() {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }

    const { data: profile } = await supabase
      .from('users')
      .select('id, full_name, email, role, employee_id, profile_image, account_status')
      .eq('id', session.user.id)
      .single();

    if (!profile || profile.account_status === 'inactive') {
      await supabase.auth.signOut();
      localStorage.removeItem(SESSION_KEY);
      return null;
    }

    const safeUser = {
      id: profile.id,
      full_name: profile.full_name,
      email: profile.email,
      role: profile.role,
      employee_id: profile.employee_id,
      profile_image: profile.profile_image,
    };

    localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
    return safeUser;
  },
};
