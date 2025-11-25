// policy-frontend/src/store/analysisStore.js
import { create } from "zustand";

export const useAnalysisStore = create((set) => ({
  result: null,
  setResult: (data) => set({ result: data }),
}));
