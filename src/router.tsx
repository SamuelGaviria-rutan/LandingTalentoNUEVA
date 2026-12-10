import { createBrowserRouter } from 'react-router'
import App from './App'
import DatosImpacto from './pages/DatosImpacto'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
  },
  {
    path: '/datos-de-impacto',
    Component: DatosImpacto,
  },
])
