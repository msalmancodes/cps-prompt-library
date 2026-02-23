import { useState, useEffect, createContext, useContext } from 'react';
import { supabase } from './supabase';

const AuthContext = createContext({});

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    // Fetch the profile row for a given auth user
    async function fetchProfile(authUser) {
        if (!authUser) {
            setProfile(null);
            return null;
        }

        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('user_id', authUser.id)
            .single();

        if (error) {
            console.error('Error fetching profile:', error);
            setProfile(null);
            return null;
        }

        setProfile(data);
        return data;
    }

    useEffect(() => {
        // Get initial session
        supabase.auth.getSession().then(({ data: { session } }) => {
            const authUser = session?.user ?? null;
            setUser(authUser);
            fetchProfile(authUser).finally(() => setLoading(false));
        });

        // Listen for auth changes
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                const authUser = session?.user ?? null;
                setUser(authUser);
                fetchProfile(authUser);
            }
        );

        return () => subscription.unsubscribe();
    }, []);

    const signUp = async (email, password, fullName) => {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: { full_name: fullName }
            }
        });
        if (error) throw error;
        // Profile is auto-created by the DB trigger
        return data;
    };

    const signIn = async (email, password) => {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        });
        if (error) throw error;
        return data;
    };

    const signOut = async () => {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
        setProfile(null);
    };

    return (
        <AuthContext.Provider value={{ user, profile, loading, signUp, signIn, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);