import PublicSite from './PublicSite.jsx'
import OperationsDashboard from './OperationsDashboard.jsx'
import './App.css'

export default function App() {
  return window.location.pathname.startsWith('/operations')
    ? <OperationsDashboard />
    : <PublicSite />
}
