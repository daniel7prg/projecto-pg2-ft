import { create } from 'zustand';
import { api } from '../helpers/helpers';
import { useAuthStore } from './auth';

export const useNotasStore = create((set) => ({
  notas: [],
  
  setNotas: (notas) => set({ notas }),

  getNotas: async () => {
    try {
      const response = await api.get('/notas/', {
        transformResponse: [(data) => {
          const parsedData = JSON.parse(data);
          return parsedData.map(item => ({
            id: item.ID.value,
            value: item.Nombre.value,
          }));
        }],
        headers: {
          'Authorization': `Bearer ${useAuthStore.getState().token}`
        }
      });
      set({ notas: response.data });
    } catch (e) {
      console.error(`${e.response.data.detail}`);
    }
  },

  reset: () => set({ notas: [] }),
}));