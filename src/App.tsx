import { Route, Routes } from 'react-router-dom'
import './index.css'
import { HomePage, InformationPage } from './pages'

export const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pokemon/:id" element={<InformationPage />} />
      </Routes>
    </>
  )
}
