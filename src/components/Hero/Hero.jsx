import './Hero.css'

// HOOKS
import { Link } from 'react-router-dom'
import { useContext } from 'react'

// COMPONENTS
import Button from '../Button/Button'

// CONTEXT
import { AppContext } from '../../contexts/AppContext'

function Hero () {
  const appContext = useContext(AppContext)

  return (
    <div className="d-flex al-center hero">
      <div className="hero-text">
        <h1>{appContext.languages[appContext.language].hero.title}</h1>
        <p>{appContext.languages[appContext.language].hero.subtitle}</p>
        <Link to="/about"><Button buttonStyle="secondary" arrow>{appContext.languages[appContext.language].hero.cta}</Button></Link>
      </div>
    </div>
  )
}

export default Hero