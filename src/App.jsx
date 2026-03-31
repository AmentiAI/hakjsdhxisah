import { HashRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import CoursePage from './pages/CoursePage.jsx'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course/:id" element={<CoursePage />} />
      </Routes>
    </HashRouter>
  )
}
