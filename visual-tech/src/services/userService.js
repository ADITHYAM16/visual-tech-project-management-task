import { supabase } from '../lib/supabase';

export const userService = {
  async getAll() {
    const { data, error } = await supabase
      .from('users')
      .select('id, full_name, email, role, employee_id, profile_image, account_status, two_fa_enabled, last_active, created_at')
      .order('created_at', { ascending: true });
    if (error) throw error;
    return data;
  },

  async getById(id) {
    const { data, error } = await supabase
      .from('users')
      .select('id, full_name, email, role, employee_id, profile_image, account_status, two_fa_enabled, last_active')
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  },

  async getByRole(role) {
    const { data, error } = await supabase
      .from('users')
      .select('id, full_name, email, role, employee_id, profile_image, account_status, two_fa_enabled, last_active')
      .eq('role', role)
      .order('full_name');
    if (error) throw error;
    return data;
  },

  // Create a new auth user + profile row (admin only)
  // Requires VITE_SUPABASE_SERVICE_KEY in .env for admin operations
  async createUser({ full_name, email, password, role, employee_id }) {
    // Sign up via standard auth (works with email confirmations disabled in Supabase)
    const { data: authData, error: authError } = await supabase.auth.admin
      ? await supabase.auth.admin.createUser({ email, password, email_confirm: true })
      : await supabase.auth.signUp({ email, password });

    if (authError) throw authError;
    const userId = authData?.user?.id;
    if (!userId) throw new Error('Failed to create auth user.');

    const { data, error } = await supabase
      .from('users')
      .insert({ id: userId, full_name, email, role, employee_id, account_status: 'active' })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, payload) {
    const { data, error } = await supabase
      .from('users')
      .update(payload)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async toggleStatus(id, currentStatus) {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    return this.update(id, { account_status: newStatus });
  },

  subscribe(callback) {
    return supabase
      .channel('users-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'users' }, callback)
      .subscribe();
  },
};

    const { data, error } = await supabase
      .from('users')
      .update(payload)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async toggleStatus(id, currentStatus) {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    return this.update(id, { account_status: newStatus });
  },

  subscribe(callback) {
    return supabase
      .channel('users-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'users' }, callback)
      .subscribe();
  },
};
