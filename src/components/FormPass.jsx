import { PaperAirplaneIcon } from "@heroicons/react/24/outline"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { toast } from "sonner"
import { useForm } from "../hooks/useForm"
import { api } from "../helpers/helpers"
import { useAuthStore } from '../store/auth'

export const FormPass = () => {
  const initialForm = {
    password: '',
    password_confirm: ''
  }
  const navigate = useNavigate()
  const user_id = useAuthStore((state) => state.user.id)
  const { formData, onInputChange } = useForm(initialForm)
  const { password, password_confirm } = formData
  const datos = { password: password, password_confirm: password_confirm }
  const [view1, setView1] = useState(false)
  const [view2, setView2] = useState(false)
  const token = useAuthStore((state) => state.token)

  const onClick = (e) => {
    e.preventDefault()
    toast.promise(api.post(`/users/${user_id}/cpasswd/`, datos, { headers: { 'Authorization': `Bearer ${token}` } }), {
      loading: 'Cargando...',
      success: (e) => {
        navigate('/login')
      },
      error: (e) => {
        if (e.response.data === "token_not_valid" || e.response.status === 401) {
          api.post('/refresh_token/', { refresh: refreshToken }).then((e) => {
            setToken(e.data.access, e.data.refresh)
          }).catch((e) => { return "ADV: Recargando pagina..." })
          return "Error: Recargue la pagina..."
        }
        else {
          console.log(e);
          
          const formatErrors = (errorData) => {
            return Object.entries(errorData)
              .map(([field, messages]) => `${field.toUpperCase()}: ${messages.join(", ")}`)
              .join("\n");
          };
          return `${formatErrors(e.response.data)}`
        }
      },
      onAutoClose: (t) => console.log(`Toast with id ${t.id} has been closed automatically`),
    })
  }

  return (
    <div className="mx-auto max-w-screen-xl px-4 py-16 sm:px-6 lg:px-8 font-poppins">
      <div className="mx-auto max-w-lg">
        <h1 className="text-center text-2xl font-bold text-minsk-600 sm:text-3xl">Cambio de contraseña</h1>

        <p className="mx-auto mt-4 max-w-md text-center text-mirage-500">
          Esta pestaña te permite cambiar la contraseña de tu cuenta, si lo haces sera necesario que vuelvas a iniciar sesión.
        </p>

        <form action="submit" className="mb-0 mt-6 space-y-4 rounded-lg p-4 shadow-lg sm:p-6 lg:p-8 bg-gray-50">
          <p className="text-center text-lg font-medium">Introduce una contraseña nueva</p>

          <div>
            <label htmlFor="password" className="sr-only">Password</label>

            <div className="relative">
              <input
                id='password'
                name="password"
                type={view1 ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={onInputChange}
                className="appearance-none block w-full px-3 py-2 border-2 border-mirage-200 rounded-md shadow-sm placeholder-mirage-300 focus:outline-none focus:ring-minsk-500 focus:border-minsk-500 sm:text-sm"
              />

              <span className="absolute inset-y-0 end-0 grid place-content-center px-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-4 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  onClick={(e) => setView1(!view1)}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </span>
            </div>
          </div>

          <div>
            <label htmlFor="password" className="sr-only">Password_confirm</label>

            <div className="relative">
            <input
                id='password_confirm'
                name="password_confirm"
                type={view2 ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password_confirm}
                onChange={onInputChange}
                className="appearance-none block w-full px-3 py-2 border-2 border-mirage-200 rounded-md shadow-sm placeholder-mirage-300 focus:outline-none focus:ring-minsk-500 focus:border-minsk-500 sm:text-sm"
              />

              <span className="absolute inset-y-0 end-0 grid place-content-center px-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-4 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  onClick={(e) => setView2(!view2)}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </span>
            </div>
          </div>

          <button
            type="submit"
            onClick={onClick}
            className="flex w-full text-mirage-50 bg-minsk-500 items-center justify-center ms-2 py-2 px-8 border-b-2 rounded-full shadow-sm text-sm font-medium hover:text-mirage-50 hover:bg-minsk-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-minsk-800 hover:border-bull-shot-500"
          >
            Enviar
            <PaperAirplaneIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  )
}
