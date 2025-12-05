import {Component} from 'react'

import {BsSearch} from 'react-icons/bs'

import Cookies from 'js-cookie'

import Loader from 'react-loader-spinner'

import Header from '../Header'
import UserProfileCard from '../UserProfileCard'
import JobCardDetails from '../JobCardDetails'
import FilterGroups from '../FilterGroups'

import './index.css'

const apiStatusConstantsForJob = {
  initialJob: 'INITIALJOB',
  successJob: 'SUCCESSJOB',
  failureJob: 'FAILUREJOB',
  inProgressJob: 'IN_PROGRESSJOB',
}

class AllJobItems extends Component {
  state = {
    initialJobsData: [],
    apiStatusForJobs: apiStatusConstantsForJob.initialJob,
    selectedEmploymentType: [],
    inputSalaryRange: '',
    inputSearch: '',
    search: '',
  }

  componentDidMount = () => {
    this.getJobsData()
  }

  getJobsData = async () => {
    this.setState({apiStatusForJobs: apiStatusConstantsForJob.inProgressJob})

    const {selectedEmploymentType, inputSalaryRange, search} = this.state

    const employmentTypeQuery = selectedEmploymentType.join(',')

    const jwtToken = Cookies.get('jwt_token')

    const jobApiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentTypeQuery}&minimum_package=${inputSalaryRange}&search=${search}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(jobApiUrl, options)

    if (response.ok === true) {
      const data = await response.json()

      const jobsData = data.jobs

      const updatedJobsData = jobsData.map(eachOne => ({
        id: eachOne.id,
        companyLogoUrl: eachOne.company_logo_url,
        title: eachOne.title,
        rating: eachOne.rating,
        location: eachOne.location,
        employmentType: eachOne.employment_type,
        packagePerAnnum: eachOne.package_per_annum,
        jobDescription: eachOne.job_description,
      }))

      this.setState({
        initialJobsData: updatedJobsData,
        apiStatusForJobs: apiStatusConstantsForJob.successJob,
      })
    } else {
      this.setState({apiStatusForJobs: apiStatusConstantsForJob.failureJob})
    }
  }

  onClickRetryForJob = () => {
    this.getJobsData()
  }

  onSearchInput = event => {
    this.setState({inputSearch: event.target.value})
  }

  onClickSearchIcon = () => {
    const {inputSearch} = this.state

    this.setState({search: inputSearch}, this.getJobsData)
  }

  onChangeSalaryRange = rangeId => {
    this.setState({inputSalaryRange: rangeId}, this.getJobsData)
  }

  onChangeType = (value, checked) => {
    this.setState(prevState => {
      if (checked) {
        return {
          selectedEmploymentType: [...prevState.selectedEmploymentType, value],
        }
      }
      return {
        selectedEmploymentType: prevState.selectedEmploymentType.filter(
          id => id !== value,
        ),
      }
    }, this.getJobsData)
  }

  renderSearchBoxView = () => {
    const {inputSearch} = this.state
    return (
      <div className="search-bar-container">
        <input
          type="search"
          placeholder="Search"
          className="input-search-bar"
          onChange={this.onSearchInput}
          value={inputSearch}
        />
        <button
          type="button"
          data-testid="searchButton"
          className="search-icon-button"
          onClick={this.onClickSearchIcon}
        >
          <BsSearch className="search-icon" />
        </button>
      </div>
    )
  }

  renderSuccessJobsView = () => {
    const {initialJobsData} = this.state
    if (initialJobsData.length !== 0) {
      return (
        <ul className="jobs-list-container">
          {initialJobsData.map(eachJob => (
            <JobCardDetails key={eachJob.id} jobItemDetails={eachJob} />
          ))}
        </ul>
      )
    }
    return (
      <div className="no-jobs-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
          alt="no jobs"
          className="no-jobs-image"
        />
        <h1 className="no-jobs-heading">No jobs Found</h1>
        <p className="no-jobs-description">
          We could not find any jobs. Try other filters
        </p>
      </div>
    )
  }

  renderFailureJobsView = () => (
    <div className="failure-job-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-job-img"
      />
      <h1 className="failure-job-heading">Oops! Something Went Wrong</h1>
      <p className="failure-job-description">
        We cannot seem to find the page you are looking for.
      </p>
      <button
        type="button"
        className="retry-button"
        onClick={this.onClickRetryForJob}
      >
        Retry
      </button>
    </div>
  )

  renderLoaderView = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  renderJobsView = () => {
    const {apiStatusForJobs} = this.state
    switch (apiStatusForJobs) {
      case apiStatusConstantsForJob.successJob:
        return this.renderSuccessJobsView()
      case apiStatusConstantsForJob.inProgressJob:
        return this.renderLoaderView()
      case apiStatusConstantsForJob.failureJob:
        return this.renderFailureJobsView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="jobs-container">
        <Header />
        <div>
          <div className="responsive-jobs-sm-container">
            {this.renderSearchBoxView()}
            <div className="profileDetials-filterGropus-with-jobDetails-section">
              <div className="profile-with-filter-section">
                <div className="profile-details-sm-section-container">
                  <UserProfileCard />
                </div>
                <hr className="line" />
                <FilterGroups
                  onChangeSalaryRange={this.onChangeSalaryRange}
                  onChangeType={this.onChangeType}
                />
              </div>
              <div className="jobDetails-section">{this.renderJobsView()}</div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default AllJobItems
