import {Link} from 'react-router-dom'
import Header from '../Header'

import './index.css'

const Home = () => (
  <div className="Home-container">
    <Header />
    <ul className="home-with-image-container">
      <li className="home-details-container">
        <h1 className="home-title">Find The Job That Fits Your Life</h1>
        <p className="home-description">
          Millions of people are searching for jobs, salary information, company
          reviews. Find the job that fits your abilities and potential.
        </p>
        <Link to="/jobs" className="find-jobs-link-button">
          <button type="button" className="find-jobs-button">
            Find Jobs
          </button>
        </Link>

        <img
          src="https://assets.ccbp.in/frontend/react-js/home-sm-bg.png"
          alt="home"
          className="home-sm-image"
        />
      </li>
      <li>
        <img
          src="https://assets.ccbp.in/frontend/react-js/home-lg-bg.png"
          alt="home"
          className="home-lg-image"
        />
      </li>
    </ul>
  </div>
)

export default Home
