import { create } from 'zustand';
import { supabase } from '../lib/supabase.js';

export const useAuth = create((set) => ({
  user: null,
  isAuthModalOpen: false,
  openAuthModal: () => set({ isAuthModalOpen: true }),
  closeAuthModal: () => set({ isAuthModalOpen: false }),
  setUser: (user) => set({ user }),
  signOut: async () => {
    await supabase.auth.signOut();
    set({ user: null });
  }
}));

// Initialize auth listener
supabase.auth.onAuthStateChange((event, session) => {
  useAuth.getState().setUser(session?.user || null);
});
