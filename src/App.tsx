import { Route, Routes } from 'react-router-dom'
import './index.css'
import { HomePage } from './pages/HomePage'
import { InformationPage } from './pages/InformationPage'
import { Header } from './components/Header'

export const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pokemon/:id" element={<InformationPage />} />
      </Routes>
    </>
  )
}
