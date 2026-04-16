import { create } from 'zustand';
import { api } from '../helpers/helpers';
import { useAuthStore } from './auth';

export const useProfesoresStore = create((set) => ({
  profesores: [],

  setProfesores: (profesores) => set({ profesores }),

  getProfesores: async () => {
    try {
      const response = await api.get('/users/userspf/', {
        transformResponse: [(data) => {
          const parsedData = JSON.parse(data);
          return parsedData.map(item => ({
            id: item.ID.value,
            value: `${item.Nombre.value} ${item.Apellido.value}`,
          }));
        }],
        headers: {
          'Authorization': `Bearer ${useAuthStore.getState().token}`
        }
      });
      set({ profesores: response.data });
    } catch (e) {
      console.error(`${e.response.data.detail}`);
    }
  },

  reset: () => set({ profesores: [] }),
}));