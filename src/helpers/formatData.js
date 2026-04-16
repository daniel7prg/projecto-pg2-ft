import * as mod from '../store/storages'

export const changeData = (data, pathname, request, formMultiple = []) => {
  if (request === 'Create') {
    if (pathname === '/alumnos') {
      const { Nombre, Apellido, Grado, Seccion } = data
      const length = Object.keys(formMultiple).length

      return {
        nombre_alumno: Nombre,
        apellido_alumno: Apellido,
        grado_id: Grado == 0 ? mod.useGradosStore.getState().grados[0].id : Grado,
        seccion_id: Seccion == 0 ? mod.useSeccionesStore.getState().secciones[0].id : Seccion,
        curso_id: length > 0 ? formMultiple.Cursos.map(item => parseInt(item.id, 10)) : formMultiple
      }
    }
    else if (pathname === '/profesores') {
      const { ID, Nombre, Grado, Seccion } = data
      const length = Object.keys(formMultiple).length
      
      return {
        id: ID,
        nombre_profesor: Nombre == 0 ? mod.useProfesoresStore.getState().profesores[0].id : Nombre,
        grado_id: Grado == 0 ? mod.useGradosStore.getState().grados[0].id : Grado,
        seccion_id: Seccion == 0 ? mod.useSeccionesStore.getState().secciones[0].id : Seccion,
        curso_id: length > 0 ? formMultiple.Cursos.map(item => parseInt(item.id, 10)) : formMultiple
      }
    }
    else if (pathname === '/notas') {
      const { Nombre, Unidad, Nota, Talentos } = data
      const length = Object.keys(formMultiple).length
      return {
        alumno_id: Nombre == 0 ? mod.useAlumnosStore.getState().alumnos[0].id : Nombre,
        unidad_id: Unidad == 0 ? mod.useUnidadesStore.getState().unidades[0].id : Unidad,
        valor_nota: Nota,
        valor_talento: Talentos,
        curso_id: length > 0 ? formMultiple.Cursos.map(item => parseInt(item.id, 10)) : formMultiple
      }
    }
    else if (pathname === '/unidades') {
      const { Nombre } = data
      return {
        nombre_unidad: Nombre,
      }
    }
    else if (pathname === '/cursos') {
      const { Nombre, Grado } = data
      return {
        nombre_curso: Nombre,
        grado_id: Grado == 0 ? mod.useGradosStore.getState().grados[0].id : Grado
      }
    }
    else if (pathname === '/secciones') {
      const { ID, Nombre, Grado } = data
      return {
        nombre_seccion: Nombre,
        grado_id: Grado == 0 ? mod.useGradosStore.getState().grados[0].id : Grado
      }
    }
    else if (pathname === '/grados') {
      const { ID, Nombre } = data
      return {
        id: ID,
        nombre_grado: Nombre,
      }
    }
    else if (pathname === '/users') {      
      const { Nombre_Usuario, Nombre, Apellido, Rol, Password } = data
      
      return {
        username: Nombre_Usuario,
        first_name: Nombre,
        last_name: Apellido,
        user_type: Rol,
        password: Password
      }
    }
  }
  if (request === 'Edit') {
    if (pathname === '/alumnos') {
      const { ID, Nombre, Apellido, Grado, Seccion } = data
      const length = Object.keys(formMultiple).length
      
      return {
        id: ID,
        nombre_alumno: Nombre,
        apellido_alumno: Apellido,
        grado_id: Grado == 0 ? mod.useGradosStore.getState().grados[0].id : Grado,
        seccion_id: Seccion == 0 ? mod.useSeccionesStore.getState().secciones[0].id : Seccion,
        curso_id: length > 0 ? formMultiple.Curso.map(item => parseInt(item.id, 10)) : formMultiple
      }
    }
    else if (pathname === '/profesores') {
      const { ID, Nombre, Grado, Seccion } = data
      const length = Object.keys(formMultiple).length

      return {
        id: ID,
        nombre_profesor: Nombre == 0 ? 1 : Nombre,
        grado_id: Grado == 0 ? mod.useGradosStore.getState().grados[0].id : Grado,
        seccion_id: Seccion == 0 ? mod.useSeccionesStore.getState().secciones[0].id : Seccion,
        curso_id: length > 0 ? formMultiple.Curso.map(item => parseInt(item.id, 10)) : formMultiple
      }
    }
    else if (pathname === '/notas') {
      const { ID, Nombre, Unidad, Nota, Talentos } = data
      const length = Object.keys(formMultiple).length
      
      return {
        id: ID,
        alumno_id: Nombre == 0 ? mod.useAlumnosStore.getState().alumnos[0].id : Nombre,
        unidad_id: Unidad == 0 ? mod.useUnidadesStore.getState().unidades[0].id : Unidad,
        valor_nota: Nota,
        valor_talento: Talentos,
        curso_id: length > 0 ? formMultiple.Curso.map(item => parseInt(item.id, 10)) : formMultiple
      }
    }
    else if (pathname === '/unidades') {
      const { ID, Nombre } = data
      return {
        id: ID,
        nombre_unidad: Nombre,
      }
    }
    else if (pathname === '/cursos') {
      const { ID, Nombre, Grado } = data
      return {
        id: ID,
        nombre_curso: Nombre,
        grado_id: Grado == 0 ? mod.useGradosStore.getState().grados[0].id : Grado
      }
    }
    else if (pathname === '/secciones') {
      const { ID, Nombre, Grado } = data
      return {
        id: ID,
        nombre_seccion: Nombre,
        grado_id: Grado == 0 ? mod.useGradosStore.getState().grados[0].id : Grado
      }
    }
    else if (pathname === '/grados') {
      const { ID, Nombre } = data
      return {
        id: ID,
        nombre_grado: Nombre,
      }
    }
    else if (pathname === '/users') {      
      const { ID, Nombre_Usuario, Nombre, Apellido, Rol, Password } = data      
      return {
        id: ID,
        username: Nombre_Usuario,
        first_name: Nombre,
        last_name: Apellido,
        user_type: Rol,
        password: Password
      }
    }
  }
}