// useSeccionesStore.js
import { create } from 'zustand';
import { api } from '../helpers/helpers';
import { useAuthStore } from './auth';

export const useSeccionesStore = create((set) => ({
  secciones: [],
  setSecciones: (secciones) => set({ secciones }),

  getSecciones: async () => {
    try {
      const { token } = useAuthStore.getState();
      const response = await api.get('/secciones/', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        transformResponse: [(data) => {
          const parsedData = JSON.parse(data);
          return parsedData
            .map((item) => ({
              id: item.ID.value,
              value: item.Nombre.value,
            }));
        }],
      });
      set({ secciones: response.data });
    } catch (error) {
      console.error(`${error.response?.data?.detail || 'Error al cargar secciones'}`);
    }
  },

  reset: () => set({ secciones: [] }),
}));
