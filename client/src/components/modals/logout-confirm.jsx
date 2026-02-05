import Modal from "./modal";
import { useTranslation } from "react-i18next";

function LogoutConfirm({ onConfirm, onCancel }) {
  const { t } = useTranslation();
  
  return (
    <Modal closeCallback={onCancel}>
       <div onClick={(e) => e.stopPropagation()} className="p-4 text-center">
          <div className="d-flex flex-column align-items-center gap-3 mb-4">
            <div 
              className="d-flex align-items-center justify-content-center rounded-circle"
              style={{ width: '64px', height: '64px', background: 'rgba(239, 68, 68, 0.2)' }}
            >
              <svg className="text-danger" style={{ width: '32px', height: '32px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </div>
            <h3 className="h5 fw-bold text-white mb-0">{t("logout.title") || "Cerrar Sesión"}</h3>
          </div>
          
          <div>
            <p className="mb-4" style={{ color: 'rgba(255,255,255,0.7)' }}>{t("logout.confirm_message") || "¿Estás seguro que quieres cerrar sesión?"}</p>
            <div className="d-flex align-items-center justify-content-center gap-2">
              <button onClick={onCancel} className="btn btn-ghost">
                {t("logout.cancel") || "Cancelar"}
              </button>
              <button onClick={onConfirm} className="btn btn-premium-danger">
                {t("logout.confirm") || "Cerrar sesión"}
              </button>
            </div>
          </div>
       </div>
    </Modal>
  )
}

export default LogoutConfirm