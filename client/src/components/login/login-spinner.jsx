import CircularProgress from '@mui/material/CircularProgress'

function LoginSpinner() {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100 gap-4" style={{ background: 'linear-gradient(135deg, #020617 0%, #0f172a 50%, #020617 100%)' }}>
      <div className="position-relative">
        <div 
          className="position-absolute top-50 start-50 translate-middle rounded-circle animate-pulse-glow"
          style={{ width: '120px', height: '120px', background: 'linear-gradient(135deg, var(--primary-500), var(--gold-500))', filter: 'blur(30px)', opacity: 0.4 }}
        ></div>
        <CircularProgress size={90} sx={{ color: 'var(--primary-500)', position: 'relative', zIndex: 10 }} />
      </div>
      <h1 className="h4 fw-bold text-gradient mb-0">Iniciando Sesión...</h1>
    </div>
  )
}

export default LoginSpinner