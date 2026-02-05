import { useContext, useState } from "react"
import { useTranslation } from "react-i18next"
import { LoginContext } from "../../contexts/login-context"

import Icon from "../accesories/icon"
import Settings from "../modals/settings"
import LogoutConfirm from "../modals/logout-confirm"

function ProfileMenu({ handleClick }) {
  const [settingsClicked, setSettingsClicked] = useState(false)
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)
  const { handleLogout, user } = useContext(LoginContext)

  const { t } = useTranslation()
  
  const handleClickSettings = () => {
    setSettingsClicked(!settingsClicked)
  }

  const handleLogoutClick = () => {
    setShowLogoutConfirm(true)
  }

  const handleConfirmLogout = () => {
    handleLogout()
    setShowLogoutConfirm(false)
  }

  const handleCancelLogout = () => {
    setShowLogoutConfirm(false)
  }

  // Obtener el nombre del usuario
  const userName = user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email : 'Usuario'

  return (
    <>
      <div 
        className="dropdown-menu-premium position-absolute animate-fade-in"
        style={{ right: 0, top: '100%', marginTop: '0.5rem', width: '280px', zIndex: 1001 }}
      >
        <div 
          className="d-flex align-items-center gap-3 p-3 border-bottom"
          style={{ 
            borderColor: 'rgba(255,255,255,0.1)',
            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), transparent)'
          }}
        >
          <div 
            className="d-flex align-items-center justify-content-center rounded-circle"
            style={{ 
              width: '48px', 
              height: '48px',
              background: 'linear-gradient(135deg, var(--primary-600), var(--gold-500))'
            }}
          >
            <Icon iconName="profile" width={28} />
          </div>
          <div>
            <p className="fw-semibold text-white mb-0">{userName}</p>
            {user?.role && <span className="badge-premium badge-info small">{user.role}</span>}
          </div>
        </div>
        <div className="p-2">
          <button 
            onClick={handleClickSettings}
            className="dropdown-item-premium w-100 text-start"
          >
            ⚙️ {t('profileMenu.settings')}
          </button>
          <div className="dropdown-divider-premium"></div>
          <button 
            onClick={handleLogoutClick} 
            className="dropdown-item-premium danger w-100 text-start"
          >
            🚪 {t('profileMenu.logout')}
          </button>
        </div>
      </div>
      {settingsClicked && <Settings handleClose={handleClickSettings} />}
      {showLogoutConfirm && <LogoutConfirm onConfirm={handleConfirmLogout} onCancel={handleCancelLogout} />}
    </>
  )
}

export default ProfileMenu