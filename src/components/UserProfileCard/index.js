import {Component} from 'react'

import Cookies from 'js-cookie'

import Loader from 'react-loader-spinner'

import ProfileDetails from '../ProfileDetails'

import './index.css'

const apiStatusConstantsForProfile = {
  initialProfile: 'INITIALPROFILE',
  successProfile: 'SUCCESSPROFILE',
  failureProfile: 'FAILUREPROFILE',
  inProgressProfile: 'IN_PROGRESSPROFILE',
}

class UserProfileCard extends Component {
  state = {
    profileDetails: {},
    apiStatusForProfile: apiStatusConstantsForProfile.initialProfile,
  }

  componentDidMount = () => {
    this.getProfileDetials()
  }

  getProfileDetials = async () => {
    this.setState({
      apiStatusForProfile: apiStatusConstantsForProfile.inProgressProfile,
    })

    const jwtToken = Cookies.get('jwt_token')

    const profileApiUrl = 'https://apis.ccbp.in/profile'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(profileApiUrl, options)

    if (response.ok === true) {
      const data = await response.json()

      const updatedProfileDetails = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }

      this.setState({
        profileDetails: updatedProfileDetails,
        apiStatusForProfile: apiStatusConstantsForProfile.successProfile,
      })
    } else {
      this.setState({
        apiStatusForProfile: apiStatusConstantsForProfile.failureProfile,
      })
    }
  }

  onClickRetryforProfile = () => {
    this.getProfileDetials()
  }

  renderSuccessProfileView = () => {
    const {profileDetails} = this.state

    return <ProfileDetails details={profileDetails} />
  }

  renderLoaderView = () => (
    <div className="loader-profile-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderFailureProfilerView = () => (
    <div className="failure-profilt-container">
      <button
        type="button"
        className="retry-profilt-button"
        onClick={this.onClickRetryforProfile}
      >
        Retry
      </button>
    </div>
  )

  renderProfileView = () => {
    const {apiStatusForProfile} = this.state
    switch (apiStatusForProfile) {
      case apiStatusConstantsForProfile.successProfile:
        return this.renderSuccessProfileView()
      case apiStatusConstantsForProfile.inProgressProfile:
        return this.renderLoaderView()
      case apiStatusConstantsForProfile.failureProfile:
        return this.renderFailureProfilerView()
      default:
        return null
    }
  }

  render() {
    return <>{this.renderProfileView()}</>
  }
}

export default UserProfileCard
