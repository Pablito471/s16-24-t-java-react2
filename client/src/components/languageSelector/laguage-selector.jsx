import { useTranslation } from "react-i18next"

function LanguageSelector() {

  const { i18n } = useTranslation()

  const lngs = {
    "en": { nativeName: "English" },
    "es": { nativeName: "Español" }
  }

  const handleChange = (e) => {
    i18n.changeLanguage(e.target.value)
  }

  return (
    <div className="position-relative">
      <select 
        name="Language" 
        id="laguage-selector" 
        onChange={handleChange}
        className="form-select form-select-premium"
        style={{ minWidth: '160px', paddingRight: '2.5rem' }}
        defaultValue=""
      >
        <option disabled value="">🌐 Idioma</option>
        {Object.keys(lngs).map((lng) => (
          <option key={lng} value={lng}>
            {lng === 'en' ? '🇺🇸' : '🇪🇸'} {lngs[lng].nativeName}
          </option>
        ))}
      </select>
    </div>
  )
}

export default LanguageSelector