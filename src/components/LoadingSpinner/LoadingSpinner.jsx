import './LoadingSpinner.css'

// ASSETS
import Spinner from '../../assets/spinner.gif'

function LoadingSpinner () {
  return (
    <div className="d-flex al-center jc-center loading-overlay-container">
      <img src={Spinner} alt="loading spinner" height="80px"/>
    </div>
  )
}

export default LoadingSpinner