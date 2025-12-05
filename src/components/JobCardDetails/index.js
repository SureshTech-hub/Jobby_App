import {Link} from 'react-router-dom'

import {BsFillStarFill, BsFillBriefcaseFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'

import './index.css'

const JobCardDetails = props => {
  const {jobItemDetails} = props
  const {
    id,
    companyLogoUrl,
    title,
    rating,
    location,
    employmentType,
    packagePerAnnum,
    jobDescription,
  } = jobItemDetails

  return (
    <li className="jobs-items-container">
      <Link to={`/jobs/${id}`} className="job-link">
        <div className="companyLogo-with-titleAndRating-container">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="company-logo"
          />
          <div>
            <h1 className="job-title-heading">{title}</h1>
            <p className="job-rating-heading">
              <BsFillStarFill className="star-icon" />
              {rating}
            </p>
          </div>
        </div>
        <div className="location-and-type-with-salary-container">
          <div className="location-with-employmenytype-container">
            <p className="job-location-text">
              <MdLocationOn className="location-icon" />
              {location}
            </p>
            <p className="job-employment-type-text">
              <BsFillBriefcaseFill className="employmentType-icon" />
              {employmentType}
            </p>
          </div>
          <p className="salary-range-text">{packagePerAnnum}</p>
        </div>
        <hr className="line" />
        <h1 className="job-description-text">Description</h1>
        <p className="job-description">{jobDescription}</p>
      </Link>
    </li>
  )
}

export default JobCardDetails
