import { create } from 'zustand'

export const useSessionStore = create((set) => ({
  token: null,
  setToken: (token) => set({ token }),
}))
