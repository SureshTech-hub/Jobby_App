import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const FilterGroups = props => {
  const renderEmploymentTypeField = () => {
    const {onChangeType} = props

    return (
      <ul className="list-of-employments-section">
        {employmentTypesList.map(eachType => {
          const onTypeChange = event => {
            const {value, checked} = event.target
            onChangeType(value, checked)
          }
          return (
            <li key={eachType.employmentTypeId} className="each-type-item">
              <input
                id={eachType.employmentTypeId}
                type="checkbox"
                value={eachType.employmentTypeId}
                className="input-checkbox"
                onChange={onTypeChange}
              />
              <label htmlFor={eachType.employmentTypeId} className="label-text">
                {eachType.label}
              </label>
            </li>
          )
        })}
      </ul>
    )
  }

  const renderEmploymentTypeItems = () => (
    <div className="employment-type-section">
      <h1 className="employment-type-heading-text">Type of Employment</h1>
      {renderEmploymentTypeField()}
    </div>
  )

  const renderSalaryRangeField = () => {
    const {onChangeSalaryRange} = props

    return (
      <ul className="list-of-salaryRange-section">
        {salaryRangesList.map(eachRange => {
          const onSalaryRange = event => {
            onChangeSalaryRange(event.target.id)
          }

          return (
            <li key={eachRange.salaryRangeId} className="each-range-item">
              <input
                id={eachRange.salaryRangeId}
                type="radio"
                className="input-radio"
                name="salaryRangeGroup"
                onChange={onSalaryRange}
              />
              <label htmlFor={eachRange.salaryRangeId} className="label-text">
                {eachRange.label}
              </label>
            </li>
          )
        })}
      </ul>
    )
  }

  const renderSalaryRangeItem = () => (
    <div className="salary-range-section">
      <h1 className="salary-range-heading-text">Salary Range</h1>
      {renderSalaryRangeField()}
    </div>
  )

  return (
    <>
      {renderEmploymentTypeItems()}
      <hr className="line" />
      {renderSalaryRangeItem()}
    </>
  )
}

export default FilterGroups
