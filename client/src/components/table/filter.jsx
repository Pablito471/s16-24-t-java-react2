import { useTranslation } from "react-i18next"
function Filter({ filters, handleChange, subfilters }) {

  const { t } = useTranslation()

  return (
    <select 
      name="filter" 
      id="sport-selector" 
      onChange={handleChange} 
      disabled={subfilters?.length < 1}
      className="form-select form-select-premium"
      style={{ minWidth: '150px' }}
    >
      <option value="all">{t('filter.all')}</option>
      {filters && filters.map((filter) => <option key={filter} value={filter}>{t(`filter.${filter}`)}</option>)}
      {subfilters && subfilters.map((filter) => <option key={filter} value={filter}>{filter}</option>)}
    </select>
  )
}

export default Filter