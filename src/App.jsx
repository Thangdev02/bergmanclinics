import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import "./App.css"
import Home from "./pages/Home/HomePage"
import Header from "./layouts/Header"
import Footer from "./layouts/Footer"
import 'bootstrap/dist/css/bootstrap.min.css';
import Schwerpunkte from "./pages/Schwerpunkte/Schwerpunkte"
import Karriere from "./pages/Karriere/Karriere"
import JobDetail from "./pages/Karriere/JobDetail"
import UberUns from "./pages/UberUns/UberUns"
import Behandlungen from "./pages/Behandlungen/Behandlungen"
import BehandlungDetail from "./pages/Behandlungen/BehandlungDetail"


function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/schwerpunkte" element={<Schwerpunkte />} />
        <Route path="/karriere" element={<Karriere />} />
        <Route path="/karriere/:id" element={<JobDetail />} />
        <Route path="/uber-uns" element={<UberUns />} />
        <Route path="/behandlungen" element={<Behandlungen />} />
        <Route path="/behandlung/:slug" element={<BehandlungDetail />} />
              </Routes>
      <Footer/>
    </Router>
  )
}

export default App
