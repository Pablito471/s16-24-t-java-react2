import { useOutletContext } from "react-router-dom";
import Icon from "../accesories/icon"
import { useTranslation } from "react-i18next";
import { PATHS } from "../../lib/const";

function NewModalButton({ handleCreateModal }) {

  const pathname = useOutletContext();
  const { t } = useTranslation();

  return (
    <button onClick={handleCreateModal} className="btn btn-gold">
      <Icon iconName="addUser" /> {t(`new.${pathname === PATHS.HEADQUARTERS ? 'headquarters' : 'member'}`)}
    </button>
  )
}

export default NewModalButton