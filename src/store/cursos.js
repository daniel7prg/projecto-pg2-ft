import { create } from 'zustand';
import { api } from '../helpers/helpers';
import { useAuthStore } from './auth';

export const useCursosStore = create((set) => ({
  cursos: [],

  setCursos: (cursos) => set({ cursos }),

  getCursos: async () => {
    try {
      const response = await api.get('/cursos/', {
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
      set({ cursos: response.data });
    } catch (e) {
      console.error(`${e.response.data.detail}`);
    }
  },

  reset: () => set({ cursos: [] }),
}));
