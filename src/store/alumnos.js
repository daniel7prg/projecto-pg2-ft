import { create } from 'zustand';
import { api } from '../helpers/helpers';
import { useAuthStore } from './auth';

export const useAlumnosStore = create((set) => ({
  alumnos: [],
  
  setAlumnos: (alumnos) => set({ alumnos }),

  getAlumnos: async () => {
    try {
      const response = await api.get('/alumnos/', {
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
      set({ alumnos: response.data });
    } catch (e) {
      console.error(`${e.response.data.detail}`);
    }
  },

  reset: () => set({ alumnos: [] }),
}));
