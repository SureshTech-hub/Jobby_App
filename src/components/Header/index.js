import {Link, withRouter} from 'react-router-dom'

import Cookies from 'js-cookie'

import {AiFillHome} from 'react-icons/ai'
import {BsFillBriefcaseFill, BsBoxArrowRight} from 'react-icons/bs'

import './index.css'

const Header = props => {
  const onClickLogout = () => {
    const {history} = props

    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <nav className="nav-bar-container">
      <div className="navbar-content-items">
        <Link to="/">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="navbar-logo"
          />
        </Link>
        <ul className="navbar-menu-icon-items">
          <Link to="/" className="navbar-linker">
            <li className="navbar-mobile-option-icon">
              <AiFillHome className="navbar-icons" />
            </li>
            <li className="navbar-lgdevice-option-text">Home</li>
          </Link>
          <Link to="/jobs" className="navbar-linker">
            <li className="navbar-mobile-option-icon">
              <BsFillBriefcaseFill className="navbar-icons" />
            </li>
            <li className="navbar-lgdevice-option-text job-option">Jobs</li>
          </Link>
          <button
            type="button"
            className="navbar-mobile-button-icon"
            onClick={onClickLogout}
          >
            <BsBoxArrowRight className="navbar-icons" />
          </button>
        </ul>
        <button
          type="button"
          className="navbar-lgdevice-Logout-button"
          onClick={onClickLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  )
}

export default withRouter(Header)
