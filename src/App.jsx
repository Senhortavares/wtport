import { Routes, Route } from 'react-router-dom'
import SiteLayout from './components/SiteLayout'
import Home from './pages/Home'
import Sobre from './pages/Sobre'
import Trabalhos from './pages/Trabalhos'
import Servicos from './pages/Servicos'
import Contato from './pages/Contato'
import Curriculo from './pages/Curriculo'


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="sobre" element={<Sobre />} />
        <Route path="trabalhos" element={<Trabalhos />} />
        <Route path="servicos" element={<Servicos />} />
        <Route path="curriculo" element={<Curriculo />} />
        <Route path="contato" element={<Contato />} />
      </Route>
    </Routes>
  )
}