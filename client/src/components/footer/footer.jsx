function Footer() {
	return (
		<footer className="footer-premium py-3 px-4 border-top" style={{ borderColor: 'rgba(255,255,255,0.05)', background: 'rgba(2, 6, 23, 0.5)' }}>
			<div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-2 small">
				<p className="mb-0" style={{ color: 'rgba(255,255,255,0.4)' }}>
					&copy; 2024 <span className="text-gradient-gold fw-semibold">Sportify</span>. Todos los derechos reservados.
				</p>
				<div className="d-flex align-items-center gap-3">
					<a href="#" className="text-decoration-none" style={{ color: 'rgba(255,255,255,0.4)' }}>Privacidad</a>
					<span style={{ color: 'rgba(255,255,255,0.2)' }}>•</span>
					<a href="#" className="text-decoration-none" style={{ color: 'rgba(255,255,255,0.4)' }}>Términos</a>
				</div>
			</div>
		</footer>
	);
}

export default Footer;
