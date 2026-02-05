import { FaWhatsapp, FaDiscord, FaEnvelope } from "react-icons/fa";
import Logo from "../../../public/image/Logo.png";

function TechnicalSupport() {
	return (
		<div className="d-flex flex-column align-items-center justify-content-center h-100 p-4">
			<div className="glass-card p-5 text-center" style={{ maxWidth: '500px' }}>
				<div className="position-relative d-inline-block mb-4">
					<div 
						className="position-absolute top-50 start-50 translate-middle rounded-circle"
						style={{ width: '120px', height: '120px', background: 'linear-gradient(135deg, var(--primary-500), var(--gold-500))', filter: 'blur(30px)', opacity: 0.4 }}
					></div>
					<img src={Logo} alt="Logo" className="position-relative" style={{ width: '80px', height: '80px', zIndex: 10 }} />
				</div>
				<h2 className="h4 fw-bold text-gradient mb-4">
					Contacto de Soporte Técnico
				</h2>
				<ul className="list-unstyled d-flex flex-column gap-3">
					<li className="d-flex align-items-center justify-content-center gap-3 p-3 rounded-3" style={{ background: 'rgba(255,255,255,0.05)' }}>
						<FaWhatsapp className="fs-4 text-success" />
						<span style={{ color: 'rgba(255,255,255,0.7)' }}>WhatsApp:</span>
						<a href="https://wa.me/tunumerodewhatsapp" className="text-decoration-none fw-medium" style={{ color: 'var(--primary-400)' }}>
							Contactar
						</a>
					</li>
					<li className="d-flex align-items-center justify-content-center gap-3 p-3 rounded-3" style={{ background: 'rgba(255,255,255,0.05)' }}>
						<FaDiscord className="fs-4" style={{ color: '#5865F2' }} />
						<span style={{ color: 'rgba(255,255,255,0.7)' }}>Discord:</span>
						<a href="https://discord.com/yourdiscord" className="text-decoration-none fw-medium" style={{ color: 'var(--primary-400)' }}>
							Unirse
						</a>
					</li>
					<li className="d-flex align-items-center justify-content-center gap-3 p-3 rounded-3" style={{ background: 'rgba(255,255,255,0.05)' }}>
						<FaEnvelope className="fs-4 text-warning" />
						<span style={{ color: 'rgba(255,255,255,0.7)' }}>Gmail:</span>
						<a href="mailto:support-sportify@gmail.com" className="text-decoration-none fw-medium" style={{ color: 'var(--primary-400)' }}>
							support-sportify@gmail.com
						</a>
					</li>
				</ul>
			</div>
		</div>
	);
}

export default TechnicalSupport;
