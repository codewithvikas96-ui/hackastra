import { createContext, useContext, useState, useEffect, useRef } from 'react';
import { supabase } from '../lib/supabase';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const authOperationInProgress = useRef(false);

    useEffect(() => {
        let mounted = true;

        async function getSession() {
            const { data: { session } } = await supabase.auth.getSession();
            if (mounted && session?.user) {
                // Fetch profile to get role
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', session.user.id)
                    .single();

                setUser({ ...session.user, ...profile });
                setLoading(false);
            } else if (mounted) {
                setUser(null);
                setLoading(false);
            }
        }

        getSession();

        const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
            if (mounted) {
                if (session?.user) {
                    const { data: profile } = await supabase
                        .from('profiles')
                        .select('*')
                        .eq('id', session.user.id)
                        .single();
                    setUser({ ...session.user, ...profile });
                } else {
                    setUser(null);
                }
                setLoading(false);
            }
        });

        return () => {
            mounted = false;
            subscription.unsubscribe();
        };
    }, []);

    const signUp = async (email, password, metadata = {}) => {
        // Prevent duplicate requests
        if (authOperationInProgress.current) {
            return { error: new Error('Signup already in progress') };
        }

        authOperationInProgress.current = true;

        try {
            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: metadata,
                },
            });
            return { data, error };
        } catch (error) {
            console.error('Supabase SignUp Error:', error);
            // Ignore AbortError if it's benign, or return it
            if (error.name === 'AbortError') {
                // Often request succeeded but was aborted by strict mode
                return { error: null, data: { user: null } }; // Or handle as warning
            }
            return { error };
        } finally {
            authOperationInProgress.current = false;
        }
    };

    const signIn = async (email, password) => {
        if (authOperationInProgress.current) {
            return { error: new Error('Sign in already in progress') };
        }

        authOperationInProgress.current = true;

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });
            return { data, error };
        } catch (error) {
            console.error('Supabase SignIn Error:', error);
            if (error.name === 'AbortError') {
                // Often request succeeded but was aborted by strict mode
                return { error: null, data: { user: null } };
            }
            return { error };
        } finally {
            authOperationInProgress.current = false;
        }
    };

    const signOut = async () => {
        const { error } = await supabase.auth.signOut();
        return { error };
    };

    const value = {
        user,
        signUp,
        signIn,
        signOut,
        loading,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
