import {BsFillStarFill, BsFillBriefcaseFill} from 'react-icons/bs'

import {MdLocationOn} from 'react-icons/md'

import './index.css'

const SimilarDetails = props => {
  const {similarJobDetails} = props
  const {
    companyLogoUrl,
    title,
    rating,
    jobDescription,
    location,
    employmentType,
  } = similarJobDetails
  return (
    <li className="each-similar-job-item-container">
      <div className="similar-job-img-with-titleAndRating-section">
        <img
          src={companyLogoUrl}
          alt="similar job company logo"
          className="similar-job-company-logo"
        />
        <div>
          <h1 className="similar-job-title">{title}</h1>
          <p className="similar-job-rating">
            <BsFillStarFill className="similar-job-icon" />
            {rating}
          </p>
        </div>
      </div>
      <div>
        <h1 className="similar-job-description-heading">Description</h1>
        <p className="similar-job-description">{jobDescription}</p>
      </div>
      <div className="similar-job-location-with-employmenytype-section">
        <p className="similar-job-location-text">
          <MdLocationOn className="similar-job-location-icon" />
          {location}
        </p>
        <p className="similar-job-employment-type-text">
          <BsFillBriefcaseFill className="similar-job-employmentType-icon" />
          {employmentType}
        </p>
      </div>
    </li>
  )
}

export default SimilarDetails
