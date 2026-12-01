import { BrowserRouter } from 'react-router'
import { StorageWarning } from '../components/ui/StorageWarning'
import { AppDataProvider } from '../state/AppDataProvider'
import { AppRoutes } from './routes'

export function App() {
  return (
    <AppDataProvider>
      <BrowserRouter>
        <StorageWarning />
        <AppRoutes />
      </BrowserRouter>
    </AppDataProvider>
  )
}
