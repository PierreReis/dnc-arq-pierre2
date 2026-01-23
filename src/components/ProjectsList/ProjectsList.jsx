import './ProjectsList.css'

// HOOKS
import { useState, useEffect, useContext } from 'react'

// SERVICES
import { getApiData } from '../../services/apiServices'

// ASSETS
import Like from '../../assets/like.svg'
import LikeFilled from '../../assets/like-filled.svg'

// COMPONENTS
import Button from '../Button/Button'

// CONTEXT
import { AppContext } from '../../contexts/AppContext'

function ProjectsList () {
  const appContext = useContext(AppContext)

  const [favProjects, setFavProjects] = useState([])
  const [projects, setProjects] = useState()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const projectsResponse = await getApiData("projects")
        setProjects(projectsResponse)
      } catch {
        setProjects([])
      }
    }
    fetchData()
  },[])

  const handleSavedProjects = (id) => {
    setFavProjects((prevFavProjects) => {
      if (prevFavProjects.includes(id)) {
        const filterArray = prevFavProjects.filter((projectId) => projectId != id)
        sessionStorage.setItem("favProjects", JSON.stringify(filterArray))

        return prevFavProjects.filter((projectId) => projectId != id)
      } else {
        sessionStorage.setItem("favProjects", JSON.stringify([...prevFavProjects, id]))

        return [...prevFavProjects, id]
      }
    })
  }

  useEffect(() => {
    const savedFavProjects = JSON.parse(sessionStorage.getItem("favProjects"))

    if (savedFavProjects) {
      setFavProjects(savedFavProjects)
    }
  },[])

  return (
    <div className="projects-section">
      <div className="projects-hero">
        <h2>{appContext.languages[appContext.language].projects.title}</h2>
        <p>{appContext.languages[appContext.language].projects.subtitle}</p>
      </div>
      <div className="projects-grid">
        {
          projects ?
            projects.map((project) => (
              <div className="d-flex fd-column al-center jc-center project-card" key={project.id}>
                <div className="tertiary-background thumb" style={{backgroundImage: `url(${project.thumb})`}}></div>
                <h3>{project.title}</h3>
                <p>{project.subtitle}</p>
                <Button buttonStyle="unstyled" onClick={() => handleSavedProjects(project.id)}>
                  <img src={favProjects.includes(project.id) ? LikeFilled : Like}/>
                </Button>
              </div>
            ))
          : null  
        }
      </div>
    </div>
  )
}

export default ProjectsList