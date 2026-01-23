import './Footer.css'

// HOOKS
import { Link } from 'react-router-dom'
import { useContext } from 'react'

// ASSETS
import DncLogo from '../../assets/dnc-logo.svg'
import FacebookIcon from '../../assets/facebook-icon.svg'
import TwitterIcon from '../../assets/twitter-icon.svg'
import LinkedinIcon from '../../assets/linkedin-icon.svg'
import InstagramIcon from '../../assets/instagram-icon.svg'
import BrazilFlag from '../../assets/brazil-flag.svg'
import UsaFlag from '../../assets/usa-flag.svg'

// COMPONENTS
import Button from '../Button/Button'

// CONTEXT
import { AppContext } from '../../contexts/AppContext'

function Footer () {
  const appContext = useContext(AppContext)
  const changeLanguage = (country) => {
    appContext.setLanguage(country)
  }

  return (
    <footer>
      <div className="container">
        <div className="d-flex jc-space-between mobile-fd-column">
          <div className="footer-logo-col">
            <img src={DncLogo}/>
            <p className="gray-1-color">{appContext.languages[appContext.language].general.footerLogoText}</p>
            <div className="d-flex social-links">
              <a href="https://www.facebook.com/?locale=pt_BR" target="_blank"><img src={FacebookIcon}/></a>
              <a href="https://x.com/?lang=pt" target="_blank"><img src={TwitterIcon}/></a>
              <a href="https://br.linkedin.com" target="_blank"><img src={LinkedinIcon}/></a>
              <a href="https://www.instagram.com" target="_blank"><img src={InstagramIcon}/></a>
            </div>
          </div>
          <div className="d-flex mobile-fd-column">
            <div className="footer-col">
              <h3>{appContext.languages[appContext.language].general.pages}</h3>
              <ul>
                <li><Link to="/">{appContext.languages[appContext.language].menu.home}</Link></li>
                <li><Link to="/about">{appContext.languages[appContext.language].menu.about}</Link></li>
                <li><Link to="/projects">{appContext.languages[appContext.language].menu.projects}</Link></li>
                <li><Link to="/contact">{appContext.languages[appContext.language].menu.contact}</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h3>{appContext.languages[appContext.language].general.contact}</h3>
              <p className="gray-1-color">R. Justino Cobra, 61 – Vila Ema | São José dos Campos – SP | CEP 12243-030</p>
              <p className="gray-1-color">suporte@escoladnc.com.br</p>
              <p className="gray-1-color">(19) 99187-4342</p>
            </div>
          </div>
        </div>
        <div className="d-flex jc-space-between footer-copy">
          <p className="gray-1-color">Copyright © DNC - 2024</p>
          <div className="d-flex langs-area">
            <Button buttonStyle="unstyled" onClick={() => changeLanguage("br")}><img src={BrazilFlag}/></Button>
            <Button buttonStyle="unstyled" onClick={() => changeLanguage("en")}><img src={UsaFlag}/></Button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer