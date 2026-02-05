import { useTranslation } from "react-i18next";

function Select({ htmlFor, id, label, firstOption, options, handleChange, optionValue }) {

  const { t } = useTranslation();

  return (
    <div className="form-group-premium">
      <label htmlFor={htmlFor} className="form-label small fw-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>{label}</label>
      <select onChange={handleChange} name={htmlFor} id={id} className="form-select form-select-premium">
        <option value="" defaultValue>{firstOption}</option>
        {options.map((opt, index) => {
          return (<option key={opt} value={optionValue ? index + 1 : opt} >
            {opt.endsWith("00") ? opt : t(`select.${opt}`)}
          </option>)
        }
        )}
      </select>
    </div>)
}

export default Select
