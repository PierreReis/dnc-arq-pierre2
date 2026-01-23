import Header from '../components/Header/Header'
import Hero from '../components/Hero/Hero'
import ProjectsList from '../components/ProjectsList/ProjectsList'
import Footer from '../components/Footer/Footer'

function Home () {
  return (
    <>
      <Header/>
      <div className="container"><Hero/></div>
      <div className="container"><ProjectsList/></div>
      <Footer/>
    </>
  )
}

export default Home