import { create } from 'zustand'

export const useCampaignStore = create((set) => ({
  campaigns: [],
  setCampaigns: (campaigns) => set({ campaigns }),
}))
