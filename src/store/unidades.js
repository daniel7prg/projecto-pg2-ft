import { create } from 'zustand';
import { api } from '../helpers/helpers';
import { useAuthStore } from './auth';

export const useUnidadesStore = create((set) => ({
  unidades: [],

  setUnidades: (unidades) => set({ unidades }),

  getUnidades: async () => {
    try {
      const response = await api.get('/unidades/', {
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
      set({ unidades: response.data });
    } catch (e) {
      const refreshToken = useAuthStore.getState().refresh;
      const setToken = useAuthStore.getState().setToken;
      if (e.response.data === "token_not_valid" || e.response.status === 401) {
        try {
          const refreshResponse = await api.post('/refresh_token/', { refresh: refreshToken });
          setToken(refreshResponse.data.access, refreshResponse.data.refresh);
          console.warn("ADV: Recargando pagina...");
        } catch {
          console.error("Error: Recargue la pagina...");
        }
      } else {
        console.error(`${e.response.data.detail}`);
      }
    }
  },

  reset: () => set({ unidades: [] }),
}));
