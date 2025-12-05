import './index.css'

const ProfileDetails = props => {
  const {details} = props
  const {name, profileImageUrl, shortBio} = details
  return (
    <div className="profile-container">
      <img src={profileImageUrl} alt="profile" className="profile-image" />
      <h1 className="user-name-text">{name}</h1>
      <p className="user-short-bio">{shortBio}</p>
    </div>
  )
}

export default ProfileDetails
