import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

// HOOKS
import { useContext } from 'react'

// PAGES
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'

// COMPONENTS
import LoadingSpinner from './components/LoadingSpinner/LoadingSpinner'

// UTILS
import ScrollTop from './utils/ScrollTop'

// CONTEXT
import { AppContext } from './contexts/AppContext'

function App () {
  const appContext = useContext(AppContext)

  if (appContext.loading) {
    return <LoadingSpinner/>
  }

  return (
    <Router>
      <ScrollTop/>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/about" element={<About/>}></Route>
        <Route path="/projects" element={<Projects/>}></Route>
        <Route path="/contact" element={<Contact/>}></Route>
      </Routes>
    </Router>
  )
}

export default App