import './ContactForm.css'

// HOOKS
import { useState, useEffect, useContext } from 'react'

// COMPONENTS
import Button from '../Button/Button'

// CONTEXT
import { AppContext } from '../../contexts/AppContext'

function ContactForm () {
  const appContext = useContext(AppContext)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  })
  const [isFormValid, setIsformValid] = useState(false)
  const [formSubmitLoading, setFormSubmitLoading] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (isFormValid) {
      setFormSubmitLoading(true)

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({...formData, access_key: "c0398323-5a5d-49b8-b0a1-a6a75cb97f2c"})
        })

        if (response.ok) {
          setFormSubmitted(true)
        } else {
          alert("Erro ao enviar os dados!")
        }
      } catch (e) {
        alert("Erro ", e)
      } finally {
        setFormSubmitLoading(false)
      }
    }
  }

  useEffect(() => {
    const isValidEmail = (email) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return emailRegex.test(email)
    }

    const isValid = formData.name.trim() &&
    formData.email.trim() &&
    isValidEmail(formData.email) &&
    formData.message.trim()

    setIsformValid(isValid)
  },[formData])

  const handleChange = (event) => {
    const {name, value} = event.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  return (
    <div className="d-flex fd-column al-center contact-form">
      <h2>{appContext.languages[appContext.language].contact.title}</h2>
      <form onSubmit={handleSubmit}>
        <div className="d-flex form-group">
          <input 
          className="form-input"
          type="text"
          id="name"
          name="name"
          placeholder={appContext.languages[appContext.language].contact.pl1} onChange={handleChange}/>
          <input 
          className="form-input"
          type="email"
          id="email"
          name="email"
          placeholder={appContext.languages[appContext.language].contact.pl2} onChange={handleChange}/>
        </div>
          <div className="d-flex form-group">
            <textarea className="form-input" name="message" id="message" placeholder={appContext.languages[appContext.language].contact.pl3} rows="4" onChange={handleChange}/>
          </div>
          <div className="d-flex al-center jc-end form-group">
            {formSubmitted && <p className="primary-color">{appContext.languages[appContext.language].contact.successMsg}</p>}
            <Button type="submit" buttonStyle="secondary" disabled={!isFormValid || formSubmitLoading}>{appContext.languages[appContext.language].general.send}</Button>
          </div>
      </form>
    </div>
  )
}

export default ContactForm