import CircularProgress from '@mui/material/CircularProgress'

function AppSkeleton() {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100 gap-3 w-100" style={{ background: 'linear-gradient(135deg, #020617 0%, #0f172a 50%, #020617 100%)' }}>
      <div className="position-relative">
        <div 
          className="position-absolute top-50 start-50 translate-middle rounded-circle animate-pulse-glow"
          style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, var(--primary-500), var(--gold-500))', filter: 'blur(25px)', opacity: 0.4 }}
        ></div>
        <CircularProgress size={40} sx={{ color: 'var(--primary-500)', position: 'relative', zIndex: 10 }} />
      </div>
      <p className="small mb-0" style={{ color: 'rgba(255,255,255,0.6)' }}>Cargando...</p>
    </div>
  )
}

export default AppSkeleton