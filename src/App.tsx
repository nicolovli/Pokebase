import { Route, Routes } from 'react-router-dom'
import './Index.css'
import { HomePage } from './pages/HomePage'
import { InformationPage } from './pages/InformationPage'

export const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/pokemon/:id" element={<InformationPage />} />
    </Routes>
  )
}
