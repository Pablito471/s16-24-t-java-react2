import { useOutletContext } from "react-router-dom";
import Icon from "../accesories/icon";
import { useTranslation } from "react-i18next";
import { PATHS } from "../../lib/const";

function SearchInput({ handleSearch }) {

  const pathname = useOutletContext();
  const { t } = useTranslation()

  return (
    <div className="search-container-premium">
      <span className="search-icon">
        <Icon iconName="magnifyingGlass" width="18" />
      </span>
      <input 
        type="text" 
        id="search" 
        name="search" 
        onChange={handleSearch} 
        placeholder={t(`search.${pathname === PATHS.HEADQUARTERS ? 'cuit' : 'dni'}`)}
        className="form-control form-control-premium"
        style={{ paddingLeft: '2.75rem', width: '280px' }}
      />
    </div>
  )
}

export default SearchInput