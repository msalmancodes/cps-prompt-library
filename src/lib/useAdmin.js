import { useState, useEffect } from 'react';
import { supabase } from './supabase';

// Check if current user is admin
export function useIsAdmin() {
    const [isAdmin, setIsAdmin] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAdmin();

        const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
            checkAdmin();
        });

        return () => subscription.unsubscribe();
    }, []);

    async function checkAdmin() {
        try {
            const { data: { user } } = await supabase.auth.getUser();

            if (!user) {
                setIsAdmin(false);
                setLoading(false);
                return;
            }

            // Look up the user's profile, then check if that profile is in admins
            const { data: profile } = await supabase
                .from('profiles')
                .select('id')
                .eq('user_id', user.id)
                .single();

            if (!profile) {
                setIsAdmin(false);
                setLoading(false);
                return;
            }

            const { data, error } = await supabase
                .from('admins')
                .select('id')
                .eq('profile_id', profile.id)
                .single();

            setIsAdmin(!!data && !error);
        } catch (err) {
            console.error('Error checking admin status:', err);
            setIsAdmin(false);
        } finally {
            setLoading(false);
        }
    }

    return { isAdmin, loading, recheckAdmin: checkAdmin };
}

// Fetch all admins (with profile info)
export function useAdmins() {
    const [admins, setAdmins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchAdmins();
    }, []);

    async function fetchAdmins() {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('admins')
                .select('id, profile_id, created_at, profiles!admins_profile_id_fkey(user_id, email, full_name)')
                .order('created_at', { ascending: true });

            console.log('Admins query result:', { data, error });
            if (error) throw error;
            setAdmins(data || []);
        } catch (err) {
            console.error('Error fetching admins:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return { admins, loading, error, refetch: fetchAdmins };
}

// Add admin by email (looks up profile first)
export async function addAdminByEmail(email) {
    const { data: { user: currentUser } } = await supabase.auth.getUser();
    if (!currentUser) throw new Error('Not authenticated');

    // Find the profile for the email
    const { data: targetProfile, error: profileError } = await supabase
        .from('profiles')
        .select('id')
        .eq('email', email)
        .single();

    if (profileError || !targetProfile) {
        throw new Error('No user found with that email. They must have an account first.');
    }

    // Check if already an admin
    const { data: existingAdmin } = await supabase
        .from('admins')
        .select('id')
        .eq('profile_id', targetProfile.id)
        .single();

    if (existingAdmin) {
        throw new Error('This user is already an admin.');
    }

    // Find the current user's profile for added_by
    const { data: currentProfile } = await supabase
        .from('profiles')
        .select('id')
        .eq('user_id', currentUser.id)
        .single();

    const { data, error } = await supabase
        .from('admins')
        .insert({
            profile_id: targetProfile.id,
            added_by: currentProfile?.id || null
        })
        .select()
        .single();

    if (error) throw error;
    return data;
}

// Remove admin
export async function removeAdmin(adminId) {
    const { error } = await supabase
        .from('admins')
        .delete()
        .eq('id', adminId);

    if (error) throw error;
}

// Fetch all user profiles (for admin user management)
export function useAllProfiles() {
    const [profiles, setProfiles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchProfiles();
    }, []);

    async function fetchProfiles() {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('profiles')
                .select('*')
                .order('created_at', { ascending: true });

            if (error) throw error;
            setProfiles(data || []);
        } catch (err) {
            console.error('Error fetching profiles:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return { profiles, loading, error, refetch: fetchProfiles };
}

// Toggle user active status
export async function toggleUserActive(profileId, isActive) {
    const { error } = await supabase
        .from('profiles')
        .update({ is_active: isActive, updated_at: new Date().toISOString() })
        .eq('id', profileId);

    if (error) throw error;
}

// Fetch all prompts for admin (including pending), with author info
export function useAdminPrompts() {
    const [prompts, setPrompts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchPrompts();
    }, []);

    async function fetchPrompts() {
        try {
            setLoading(true);

            const { data, error } = await supabase
                .from('prompts')
                .select('*, profiles(full_name, email)')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setPrompts(data || []);
        } catch (err) {
            console.error('Error fetching admin prompts:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return { prompts, loading, error, refetch: fetchPrompts };
}

// Update prompt status
export async function updatePromptStatus(promptId, status) {
    const { error } = await supabase
        .from('prompts')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', promptId);

    if (error) throw error;
}

// Delete prompt
export async function deletePrompt(promptId) {
    const { error } = await supabase
        .from('prompts')
        .delete()
        .eq('id', promptId);

    if (error) throw error;
}