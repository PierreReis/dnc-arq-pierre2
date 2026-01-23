import './Banner.css'

function Banner (props) {
  return (
    <div className="d-flex al-end banner" style={{backgroundImage: `url(/${props.image})`}}>
      <div className="container">
        <div className="d-flex al-center jc-center title-panel">
          <h1>{props.title}</h1>
        </div>
      </div>
    </div>
  )
}

export default Banner