import {
    UserGroupIcon, BookOpenIcon, NumberedListIcon,
    BookmarkSquareIcon, QueueListIcon, AcademicCapIcon,
    ClipboardDocumentCheckIcon, UserPlusIcon
} from '@heroicons/react/24/outline'

export const modulesAdmin = [
    { id: 1, name: 'Usuarios', path: '/users' },
    { id: 2, name: 'Profesores', path: '/profesores' },
    { id: 3, name: 'Cursos', path: '/cursos' },
    { id: 4, name: 'Unidades', path: '/unidades' },
    { id: 5, name: 'Grados', path: '/grados' },
    { id: 6, name: 'Secciones', path: '/secciones' },
    { id: 7, name: 'Alumnos', path: '/alumnos' },
    { id: 8, name: 'Notas', path: '/notas' },
]

export const iconsModulesAdmin = [
    { id: 1, name: 'Usuarios', path: '/users', icon: UserGroupIcon },
    { id: 2, name: 'Profesores', path: '/profesores', icon: UserPlusIcon },
    { id: 3, name: 'Cursos', path: '/cursos', icon: BookOpenIcon },
    { id: 4, name: 'Unidades', path: '/unidades', icon: NumberedListIcon },
    { id: 5, name: 'Grados', path: '/grados', icon: BookmarkSquareIcon },
    { id: 6, name: 'Secciones', path: '/secciones', icon: QueueListIcon },
    { id: 7, name: 'Alumnos', path: '/alumnos', icon: AcademicCapIcon },
    { id: 8, name: 'Notas', path: '/notas', icon: ClipboardDocumentCheckIcon },
]

export const modulesSecretary = [
    { id: 1, name: 'Cursos', path: '/cursos' },
    { id: 2, name: 'Profesores', path: '/profesores' },
    { id: 3, name: 'Unidades', path: '/unidades' },
    { id: 4, name: 'Grados', path: '/grados' },
    { id: 5, name: 'Secciones', path: '/secciones' },
    { id: 6, name: 'Alumnos', path: '/alumnos' },
    { id: 7, name: 'Notas', path: '/notas' },
]

export const iconsModulesSecretary = [
    { id: 1, name: 'Cursos', path: '/cursos', icon: BookOpenIcon },
    { id: 2, name: 'Profesores', path: '/profesores', icon: UserPlusIcon },
    { id: 3, name: 'Unidades', path: '/unidades', icon: NumberedListIcon },
    { id: 4, name: 'Grados', path: '/grados', icon: BookmarkSquareIcon },
    { id: 5, name: 'Secciones', path: '/secciones', icon: QueueListIcon },
    { id: 6, name: 'Alumnos', path: '/alumnos', icon: AcademicCapIcon },
    { id: 7, name: 'Notas', path: '/notas', icon: ClipboardDocumentCheckIcon },
]

export const modulesTeacher = [
    { id: 1, name: 'Notas', path: '/notas' },
]

export const iconsModulesTeacher = [
    { id: 1, name: 'Notas', path: '/notas', icon: ClipboardDocumentCheckIcon },
]
