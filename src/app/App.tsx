import { BrowserRouter } from 'react-router'
import { useMascotHover } from '../components/art/useMascotHover'
import { StorageWarning } from '../components/ui/StorageWarning'
import { AppDataProvider } from '../state/AppDataProvider'
import { AppRoutes } from './routes'

export function App() {
  useMascotHover()
  return (
    <AppDataProvider>
      <BrowserRouter>
        <StorageWarning />
        <AppRoutes />
      </BrowserRouter>
    </AppDataProvider>
  )
}
