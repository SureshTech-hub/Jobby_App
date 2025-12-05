import {Component} from 'react'
import {Redirect} from 'react-router-dom'

import Cookies from 'js-cookie'

import './index.css'

class Login extends Component {
  state = {
    inputUserName: '',
    inputPassword: '',
    isApiStatus: false,
    errorMsg: '',
  }

  onChangeUserName = event => {
    this.setState({inputUserName: event.target.value})
  }

  onChangePassword = event => {
    this.setState({inputPassword: event.target.value})
  }

  onSuccessSubmit = jwtToken => {
    const {history} = this.props

    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onFailureSubmit = errorMsg => {
    this.setState({isApiStatus: true, errorMsg})
  }

  onSubmitForm = async event => {
    event.preventDefault()
    const {inputUserName, inputPassword} = this.state
    const userDetails = {username: inputUserName, password: inputPassword}
    const apiUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(apiUrl, options)
    const data = await response.json()
    if (response.ok === true) {
      this.onSuccessSubmit(data.jwt_token)
    } else {
      this.onFailureSubmit(data.error_msg)
    }
  }

  render() {
    const {isApiStatus, errorMsg} = this.state
    const {inputUserName, inputPassword} = this.state

    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <div className="jobby-app-container">
        <form className="jobby-form-container" onSubmit={this.onSubmitForm}>
          <div className="form-details-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
              className="form-logo"
            />
            <div className="input-details-container">
              <label htmlFor="inputUserName" className="input-name-label">
                USERNAME
              </label>
              <input
                id="inputUserName"
                value={inputUserName}
                type="text"
                placeholder="Username"
                className="input-text"
                onChange={this.onChangeUserName}
              />
            </div>
            <div className="input-details-container">
              <label htmlFor="inputPassword" className="input-name-label">
                PASSWORD
              </label>
              <input
                id="inputPassword"
                value={inputPassword}
                type="password"
                placeholder="Password"
                className="input-text"
                onChange={this.onChangePassword}
              />
            </div>
            <button type="submit" className="login-button">
              Login
            </button>
            {isApiStatus && <p className="login-failed-msg">*{errorMsg}</p>}
          </div>
        </form>
      </div>
    )
  }
}

export default Login
