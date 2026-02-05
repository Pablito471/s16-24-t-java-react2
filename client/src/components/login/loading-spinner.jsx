import CircularProgress from '@mui/material/CircularProgress'

function LoadingSpinner({ size, text }) {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center gap-3 w-100" style={{ minHeight: '200px' }}>
      <div className="position-relative">
        <div 
          className="position-absolute top-50 start-50 translate-middle rounded-circle animate-pulse-glow"
          style={{ width: '60px', height: '60px', background: 'linear-gradient(135deg, var(--primary-500), var(--gold-500))', filter: 'blur(20px)', opacity: 0.3 }}
        ></div>
        <CircularProgress size={size || 40} sx={{ color: 'var(--primary-500)' }} />
      </div>
      {text && <p className="small animate-pulse mb-0" style={{ color: 'rgba(255,255,255,0.6)' }}>{text}</p>}
    </div>
  )
}

export default LoadingSpinner