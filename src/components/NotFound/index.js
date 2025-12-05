import './index.css'

const NotFound = () => (
  <div className="notFound-container">
    <div className="notFound-responsive-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/jobby-app-not-found-img.png"
        alt="not found"
        className="not-found-img"
      />
      <h1 className="page-notFound-heading">Page Not Found</h1>
      <p className="page-notFound-description">
        we are sorry, the page you requested could not be found
      </p>
    </div>
  </div>
)

export default NotFound
