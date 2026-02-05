import { useContext, useState, useEffect } from "react"
import { useTranslation } from "react-i18next"
import Icon from "../accesories/icon"
import Modal from "./modal.jsx"
import LanguageSelector from "../languageSelector/laguage-selector"
import { LoginContext } from "../../contexts/login-context"
import { usersAPI } from "../../lib/api"

function Settings({ handleClose }) {
  const { t, i18n } = useTranslation()
  const { user, setUser } = useContext(LoginContext)
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  
  const [notifications, setNotifications] = useState({
    newReport: { desktop: true, email: false },
    withdrawal: { desktop: true, email: true },
    income: { desktop: false, email: true },
    newMember: { desktop: true, email: false }
  })
  
  const [theme, setTheme] = useState('light')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })
  const [activeTab, setActiveTab] = useState('profile')

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        fullName: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email || '',
        email: user.email || ''
      }))
    }
    // Cargar tema guardado
    const savedTheme = localStorage.getItem('sportify_theme') || 'light'
    setTheme(savedTheme)
    document.documentElement.classList.toggle('dark', savedTheme === 'dark')
    
    // Cargar notificaciones guardadas
    const savedNotifications = localStorage.getItem('sportify_notifications')
    if (savedNotifications) {
      setNotifications(JSON.parse(savedNotifications))
    }
  }, [user])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleNotificationChange = (key, type) => {
    setNotifications(prev => ({
      ...prev,
      [key]: { ...prev[key], [type]: !prev[key][type] }
    }))
  }

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme)
    localStorage.setItem('sportify_theme', newTheme)
    document.documentElement.classList.toggle('dark', newTheme === 'dark')
  }

  const handleSaveProfile = async () => {
    setLoading(true)
    setMessage({ type: '', text: '' })
    try {
      const updateData = {
        firstName: formData.fullName.split(' ')[0],
        lastName: formData.fullName.split(' ').slice(1).join(' ') || '',
        email: formData.email
      }
      
      const response = await usersAPI.update(user.id, updateData)
      if (response.data) {
        setUser({ 
          ...user, 
          firstName: updateData.firstName,
          lastName: updateData.lastName,
          email: updateData.email
        })
        setMessage({ type: 'success', text: t('settings.save_success') || 'Perfil actualizado correctamente' })
      }
    } catch (error) {
      console.error(error)
      setMessage({ type: 'error', text: t('settings.save_error') || 'Error al guardar los cambios' })
    }
    setLoading(false)
  }

  const handleChangePassword = async () => {
    if (formData.newPassword !== formData.confirmPassword) {
      setMessage({ type: 'error', text: t('settings.password_mismatch') || 'Las contraseñas no coinciden' })
      return
    }
    if (formData.newPassword.length < 6) {
      setMessage({ type: 'error', text: t('settings.password_too_short') || 'La contraseña debe tener al menos 6 caracteres' })
      return
    }
    
    setLoading(true)
    setMessage({ type: '', text: '' })
    try {
      await usersAPI.update(user.id, {
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword
      })
      setMessage({ type: 'success', text: t('settings.password_changed') || 'Contraseña cambiada correctamente' })
      setFormData(prev => ({ ...prev, currentPassword: '', newPassword: '', confirmPassword: '' }))
    } catch (error) {
      console.error(error)
      setMessage({ type: 'error', text: t('settings.password_error') || 'Error al cambiar la contraseña' })
    }
    setLoading(false)
  }

  const handleSaveNotifications = () => {
    localStorage.setItem('sportify_notifications', JSON.stringify(notifications))
    setMessage({ type: 'success', text: t('settings.notifications_saved') || 'Preferencias de notificaciones guardadas' })
  }

  const handleSaveAll = async () => {
    await handleSaveProfile()
    handleSaveNotifications()
    setTimeout(() => {
      setMessage({ type: '', text: '' })
    }, 2000)
  }
  
  return (
    <Modal closeCallback={handleClose}>
      <div onClick={(e) => e.stopPropagation()} className="w-100">
        {/* Header */}
        <div className="modal-header-premium d-flex align-items-center justify-content-between p-4 border-bottom" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <h2 className="h5 fw-bold text-gradient mb-0">{t("settings.title") || "Configuración"}</h2>
          <button onClick={handleClose} className="btn btn-icon">
            <Icon iconName="x" />
          </button>
        </div>

        {/* Tabs */}
        <div className="tabs-premium d-flex border-bottom" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <button 
            onClick={() => setActiveTab('profile')}
            className={`tab-item px-4 py-3 small fw-medium position-relative ${activeTab === 'profile' ? 'active' : ''}`}
          >
            {t("settings.profile_title") || "Perfil"}
          </button>
          <button 
            onClick={() => setActiveTab('security')}
            className={`tab-item px-4 py-3 small fw-medium position-relative ${activeTab === 'security' ? 'active' : ''}`}
          >
            {t("settings.security") || "Seguridad"}
          </button>
          <button 
            onClick={() => setActiveTab('notifications')}
            className={`tab-item px-4 py-3 small fw-medium position-relative ${activeTab === 'notifications' ? 'active' : ''}`}
          >
            {t("settings.notifications_title") || "Notificaciones"}
          </button>
          <button 
            onClick={() => setActiveTab('system')}
            className={`tab-item px-4 py-3 small fw-medium position-relative ${activeTab === 'system' ? 'active' : ''}`}
          >
            {t("settings.system_title") || "Sistema"}
          </button>
        </div>

        {/* Content */}
        <div className="modal-body-premium p-4 overflow-auto scrollbar-premium" style={{ maxHeight: '50vh' }}>
          {/* Tab: Perfil */}
          {activeTab === 'profile' && (
            <div className="d-flex flex-column gap-3">
              <div className="form-group-premium">
                <label className="form-label small fw-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>{t("settings.full_name") || "Nombre completo"}</label>
                <input 
                  type="text" 
                  name="fullName" 
                  value={formData.fullName}
                  onChange={handleChange}
                  className="form-control form-control-premium"
                />
              </div>
              <div className="form-group-premium">
                <label className="form-label small fw-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>{t("settings.email") || "Email"}</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  className="form-control form-control-premium"
                />
              </div>
              <button 
                onClick={handleSaveProfile}
                disabled={loading}
                className="btn btn-premium-success"
              >
                {loading ? t("settings.saving") || "Guardando..." : t("settings.save_profile") || "Guardar perfil"}
              </button>
            </div>
          )}

          {/* Tab: Seguridad */}
          {activeTab === 'security' && (
            <div className="d-flex flex-column gap-3">
              <p style={{ color: 'rgba(255,255,255,0.6)' }} className="small mb-0">{t("settings.change_password") || "Cambiar contraseña"}</p>
              <div className="form-group-premium">
                <label className="form-label small fw-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>{t("settings.current_password") || "Contraseña actual"}</label>
                <input 
                  type="password" 
                  name="currentPassword" 
                  value={formData.currentPassword}
                  onChange={handleChange}
                  className="form-control form-control-premium"
                />
              </div>
              <div className="form-group-premium">
                <label className="form-label small fw-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>{t("settings.new_password") || "Nueva contraseña"}</label>
                <input 
                  type="password" 
                  name="newPassword" 
                  value={formData.newPassword}
                  onChange={handleChange}
                  className="form-control form-control-premium"
                />
              </div>
              <div className="form-group-premium">
                <label className="form-label small fw-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>{t("settings.confirm_password") || "Confirmar contraseña"}</label>
                <input 
                  type="password" 
                  name="confirmPassword" 
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="form-control form-control-premium"
                />
              </div>
              <button 
                onClick={handleChangePassword}
                disabled={loading}
                className="btn btn-gold"
              >
                {loading ? t("settings.changing") || "Cambiando..." : t("settings.change_password_btn") || "Cambiar contraseña"}
              </button>
            </div>
          )}

          {/* Tab: Notificaciones */}
          {activeTab === 'notifications' && (
            <div className="d-flex flex-column gap-3">
              <div className="row g-3 small fw-medium" style={{ color: 'rgba(255,255,255,0.6)' }}>
                <div className="col-4"></div>
                <div className="col-4 text-center">{t("settings.desktop") || "Escritorio"}</div>
                <div className="col-4 text-center">{t("settings.email_column") || "Correo"}</div>
              </div>
              
              {[
                { key: 'newReport', label: t("settings.new_report") || "Nuevo reporte" },
                { key: 'withdrawal', label: t("settings.withdrawal") || "Retiros" },
                { key: 'income', label: t("settings.income") || "Ingresos" },
                { key: 'newMember', label: t("settings.new_member") || "Nuevo miembro" }
              ].map(({ key, label }) => (
                <div key={key} className="row g-3 align-items-center py-2 border-bottom" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                  <div className="col-4 small" style={{ color: 'rgba(255,255,255,0.8)' }}>{label}</div>
                  <div className="col-4 d-flex justify-content-center">
                    <input 
                      type="checkbox" 
                      checked={notifications[key]?.desktop || false}
                      onChange={() => handleNotificationChange(key, 'desktop')}
                      className="form-check-input"
                    />
                  </div>
                  <div className="col-4 d-flex justify-content-center">
                    <input 
                      type="checkbox" 
                      checked={notifications[key]?.email || false}
                      onChange={() => handleNotificationChange(key, 'email')}
                      className="form-check-input"
                    />
                  </div>
                </div>
              ))}
              
              <button onClick={handleSaveNotifications} className="btn btn-premium-primary mt-3">
                {t("settings.save_notifications") || "Guardar preferencias"}
              </button>
            </div>
          )}

          {/* Tab: Sistema */}
          {activeTab === 'system' && (
            <div className="d-flex flex-column gap-4">
              {/* Tema */}
              <div className="d-flex flex-column gap-2">
                <label className="small fw-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>{t("settings.theme") || "Tema"}</label>
                <div className="d-flex gap-2">
                  <button 
                    onClick={() => handleThemeChange('light')}
                    className={`flex-grow-1 py-3 px-4 rounded-3 border transition-all ${theme === 'light' ? 'border-primary bg-primary bg-opacity-10' : ''}`}
                    style={{ 
                      borderColor: theme === 'light' ? 'var(--primary-500)' : 'rgba(255,255,255,0.1)',
                      color: theme === 'light' ? 'var(--primary-500)' : 'rgba(255,255,255,0.6)',
                      background: theme === 'light' ? 'rgba(139, 92, 246, 0.1)' : 'transparent'
                    }}
                  >
                    ☀️ {t("settings.light_theme") || "Claro"}
                  </button>
                  <button 
                    onClick={() => handleThemeChange('dark')}
                    className={`flex-grow-1 py-3 px-4 rounded-3 border transition-all`}
                    style={{ 
                      borderColor: theme === 'dark' ? 'var(--primary-500)' : 'rgba(255,255,255,0.1)',
                      color: theme === 'dark' ? 'var(--primary-500)' : 'rgba(255,255,255,0.6)',
                      background: theme === 'dark' ? 'rgba(139, 92, 246, 0.1)' : 'transparent'
                    }}
                  >
                    🌙 {t("settings.dark_theme") || "Oscuro"}
                  </button>
                </div>
              </div>
              
              {/* Idioma */}
              <div className="d-flex flex-column gap-2">
                <label className="small fw-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>{t("settings.language") || "Idioma"}</label>
                <LanguageSelector />
              </div>
            </div>
          )}
        </div>

        {/* Messages */}
        {message.text && (
          <div className={`mx-4 mb-3 p-3 rounded-3 small ${message.type === 'success' ? 'alert-success-premium' : 'alert-danger-premium'}`}>
            {message.text}
          </div>
        )}

        {/* Footer */}
        <div className="modal-footer-premium d-flex align-items-center justify-content-end gap-2 p-4 border-top" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <button onClick={handleClose} className="btn btn-ghost">
            {t("settings.cancel") || "Cancelar"}
          </button>
          <button 
            onClick={handleSaveAll}
            disabled={loading}
            className="btn btn-gold"
          >
            {loading ? t("settings.saving") || "Guardando..." : t("settings.save_all") || "Guardar todo"}
          </button>
        </div>
      </div>
    </Modal>
  )
}

export default Settings