import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToHash from './components/ScrollToHash'
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import VisitPage from "./pages/VisitPage";
import OurStoryPage from "./pages/OurStoryPage";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/visit" element={<VisitPage />} />
        <Route path="/our-story" element={<OurStoryPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}