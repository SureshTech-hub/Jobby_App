import './index.css'

const SkillsItems = props => {
  const {requiredSkillDetails} = props
  const {imageUrl, name} = requiredSkillDetails

  return (
    <li className="each-skill-item">
      <img src={imageUrl} alt={name} className="skill-logo" />
      <p className="skill-name">{name}</p>
    </li>
  )
}

export default SkillsItems
