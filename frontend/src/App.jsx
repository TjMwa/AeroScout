import { useEffect } from 'react'
import PublicSite from './PublicSite.jsx'
import OperationsDashboard from './OperationsDashboard.jsx'
import './App.css'

export default function App() {
  const isOperations = window.location.pathname.startsWith('/operations')

  useEffect(() => {
    document.title = isOperations ? 'Aero Scout | Operations preview' : 'Aero Scout X | Field systems'
  }, [isOperations])

  return isOperations ? <OperationsDashboard /> : <PublicSite />
}
