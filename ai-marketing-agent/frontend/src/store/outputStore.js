import { create } from 'zustand'

export const useOutputStore = create((set) => ({
  outputs: {},
  setOutput: (key, value) => set((state) => ({ outputs: { ...state.outputs, [key]: value } })),
}))
