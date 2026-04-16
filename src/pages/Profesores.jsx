import { Layout } from "../helpers/Layout"
import { DataTable, Header } from "../components/componentes"
import { useEffect, useState } from "react"
import { columnsProfesores as columns, DatoProvider, api } from '../helpers/helpers'
import { useRequest } from "../hooks/chooks"
import { toast } from "sonner"
import { useAuthStore, useGradosStore, useCursosStore, useSeccionesStore, useProfesoresStore } from '../store/storages'

const ProfesorPage = () => {
  const [info, setInfo] = useState([])
  const { load, setLoad } = useRequest()
  const setToken = useAuthStore((state) => state.setToken)
  const token = useAuthStore((state) => state.token)
  const refreshToken = useAuthStore((state) => state.refresh)
  const profesores = useProfesoresStore((state) => state.profesores)
  const getProfesores = useProfesoresStore((state) => state.getProfesores);
  const grados = useGradosStore((state) => state.grados)
  const getGrados = useGradosStore((state) => state.getGrados);
  const cursos = useCursosStore((state) => state.cursos)
  const getCursos = useCursosStore((state) => state.getCursos);
  const secciones = useSeccionesStore((state) => state.secciones)
  const getSecciones = useSeccionesStore((state) => state.getSecciones);

  const initialForm = {
    Nombre: {
      tag: 'select',
      type: 'text',
      value: 0,
      disabled: false,
      multiple: false,
      options: profesores
    },
    Grado: {
      tag: 'select',
      type: 'text',
      value: 0,
      disabled: false,
      multiple: false,
      options: grados
    },
    Seccion: {
      tag: 'select',
      type: 'text',
      value: 0,
      disabled: false,
      multiple: false,
      options: secciones
    },
    Cursos: {
      tag: 'select',
      type: 'text',
      value: [],
      disabled: false,
      multiple: true,
      options: cursos
    }
  }
  
  useEffect(() => {
    getGrados()
    getCursos()
    getSecciones()
    getProfesores()
    
    toast.promise(api.get('/profesores/', { headers: { 'Authorization': `Bearer ${token}` } }), {
      loading: 'Cargando...',
      success: (e) => {
        setInfo(e.data)
        setLoad(false)
        return "Proceso finalizado correctamente"
      },
      error: (e) => {
        if (e.response.data === "token_not_valid" || e.response.status === 401) {
          api.post('/refresh_token/', { refresh: refreshToken }).then((e) => {
            setToken(e.data.access, e.data.refresh)
            setLoad(true)
          }).catch((e) => { setLoad(true) })
          return "ADV: Recargando pagina..."
        }
        else {
          return e.response.data.detail
        }
      },
      onAutoClose: (t) => console.log(`Toast with id ${t.id} has been closed automatically`),
    })
    
  }, [load, token])

  return (
    <Layout>
      <Header title="Profesores" form={initialForm} />
      {info.length > 0 ? <DataTable data={info} columns={columns} /> : <p>Cargando...</p>}
    </Layout>
  )
}

export const Profesores = () => (
  <DatoProvider>
    <ProfesorPage />
  </DatoProvider>
)