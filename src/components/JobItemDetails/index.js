import {Component} from 'react'
import Cookies from 'js-cookie'

import {
  BsFillStarFill,
  BsFillBriefcaseFill,
  BsBoxArrowUpRight,
} from 'react-icons/bs'

import {MdLocationOn} from 'react-icons/md'

import Loader from 'react-loader-spinner'

import Header from '../Header'
import SimilarDetails from '../SimilarDetails'
import SkillsItems from '../SkillsItems'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class JobItemDetails extends Component {
  state = {
    initialJobDetailsData: {},
    initialSkillsData: [],
    initialLifeAtCompanyData: {},
    initialSimilarData: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount = () => {
    this.getjobDetailsData()
  }

  getjobDetailsData = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const {match} = this.props
    const {params} = match
    const {id} = params

    const jwtToken = Cookies.get('jwt_token')

    const jobDetailsUrl = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(jobDetailsUrl, options)

    if (response.ok === true) {
      const data = await response.json()

      const jobDetailsData = data.job_details
      const lifeAtCompanyDetails = jobDetailsData.life_at_company
      const jobSkills = jobDetailsData.skills
      const similarJobsData = data.similar_jobs

      const updatedData = {
        id: jobDetailsData.id,
        companyLogoUrl: jobDetailsData.company_logo_url,
        companyWebsiteUrl: jobDetailsData.company_website_url,
        title: jobDetailsData.title,
        rating: jobDetailsData.rating,
        location: jobDetailsData.location,
        employmentType: jobDetailsData.employment_type,
        packagePerAnnum: jobDetailsData.package_per_annum,
        jobDescription: jobDetailsData.job_description,
      }

      const updatedSkillsDetailData = jobSkills.map(eachSkill => ({
        name: eachSkill.name,
        imageUrl: eachSkill.image_url,
      }))

      const updatedLifeAtCompanyDetails = {
        description: lifeAtCompanyDetails.description,
        imageUrl: lifeAtCompanyDetails.image_url,
      }

      const updatedSimilarDetailsData = similarJobsData.map(eachOne => ({
        id: eachOne.id,
        companyLogoUrl: eachOne.company_logo_url,
        title: eachOne.title,
        rating: eachOne.rating,
        jobDescription: eachOne.job_description,
        location: eachOne.location,
        employmentType: eachOne.employment_type,
      }))

      this.setState({
        initialJobDetailsData: updatedData,
        initialSkillsData: updatedSkillsDetailData,
        initialLifeAtCompanyData: updatedLifeAtCompanyDetails,
        initialSimilarData: updatedSimilarDetailsData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onClickRetry = () => {
    this.getjobDetailsData()
  }

  renderCompanyDetailsView = () => {
    const {initialJobDetailsData} = this.state
    const {
      companyLogoUrl,
      title,
      rating,
      location,
      employmentType,
      packagePerAnnum,
    } = initialJobDetailsData

    return (
      <>
        <div className="JobItem-img-with-titleAndRating-section">
          <img
            src={companyLogoUrl}
            alt="job details company logo"
            className="jobDetails-company-logo"
          />
          <div>
            <h1 className="job-item-title">{title}</h1>
            <p className="job-item-rating">
              <BsFillStarFill className="job-item-star-icon" /> {rating}
            </p>
          </div>
        </div>
        <div className="job-item-location-and-type-with-salary-section">
          <div className="job-item-location-with-employmenytype-section">
            <p className="job-item-location-text">
              <MdLocationOn className="job-item-location-icon" />
              {location}
            </p>
            <p className="job-item-employment-type-text">
              <BsFillBriefcaseFill className="job-item-employmentType-icon" />
              {employmentType}
            </p>
          </div>
          <p className="job-item-salary-range-text">{packagePerAnnum}</p>
        </div>
      </>
    )
  }

  renderCompanyDescriptionView = () => {
    const {initialJobDetailsData} = this.state
    const {companyWebsiteUrl, jobDescription} = initialJobDetailsData

    return (
      <div className="job-item-company-description-section">
        <div className="job-item-description-with-websiteUrl-section">
          <h1 className="job-item-company-description-text">Description</h1>
          <button type="button" className="visit-button">
            <a
              href={`${companyWebsiteUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="anchor-tag"
            >
              Visit
              <BsBoxArrowUpRight className="visit-icon" />
            </a>
          </button>
        </div>
        <p className="job-item-description">{jobDescription}</p>
      </div>
    )
  }

  renderSkillsView = () => {
    const {initialSkillsData} = this.state

    return (
      <div className="job-item-skills-section">
        <h1 className="job-item-skills-heading">Skills</h1>
        <ul className="job-item-list-section-container">
          {initialSkillsData.map(eachSkill => (
            <SkillsItems
              key={eachSkill.name}
              requiredSkillDetails={eachSkill}
            />
          ))}
        </ul>
      </div>
    )
  }

  renderLifeAtCompanyView = () => {
    const {initialLifeAtCompanyData} = this.state

    const {imageUrl, description} = initialLifeAtCompanyData

    return (
      <div className="job-item-lifeAtCompany-section-container">
        <h1 className="life-at-company-heading">Life at Company</h1>
        <div className="life-at-company-with-description-and-img-section">
          <p className="life-at-company-description">{description}</p>
          <img
            src={imageUrl}
            alt="life at company"
            className="life-at-company-img"
          />
        </div>
      </div>
    )
  }

  renderSimilarDataView = () => {
    const {initialSimilarData} = this.state

    return (
      <ul className="similar-job-details-container-section">
        {initialSimilarData.map(eachItem => (
          <SimilarDetails key={eachItem.id} similarJobDetails={eachItem} />
        ))}
      </ul>
    )
  }

  renderJobDetailsSuccessView = () => (
    <div>
      <div className="responsive-jobItem-sm-container">
        <div className="jobitems-Details-section">
          {this.renderCompanyDetailsView()}
          <hr className="horizontal-line" />
          {this.renderCompanyDescriptionView()}
          {this.renderSkillsView()}
          {this.renderLifeAtCompanyView()}
        </div>
        <div className="similar-job-Details-section">
          <h1>Similar Jobs</h1>
          {this.renderSimilarDataView()}
        </div>
      </div>
    </div>
  )

  renderLoaderView = () => (
    <div className="loader-container-section" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderJobDetailsFailureJobsView = () => (
    <div className="similar-failure-job-container-section">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="similar-failure-job-img"
      />
      <h1 className="similar-failure-job-heading">
        Oops! Something Went Wrong
      </h1>
      <p className="similar-failure-job-description">
        We cannot seem to find the page you are looking for.
      </p>
      <button
        type="button"
        className="similar-retry-button"
        onClick={this.onClickRetry}
      >
        Retry
      </button>
    </div>
  )

  renderJobsDetailsView = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderJobDetailsSuccessView()
      case apiStatusConstants.inProgress:
        return this.renderLoaderView()
      case apiStatusConstants.failure:
        return this.renderJobDetailsFailureJobsView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="job-item-details-container">
        <Header />
        {this.renderJobsDetailsView()}
      </div>
    )
  }
}

export default JobItemDetails
