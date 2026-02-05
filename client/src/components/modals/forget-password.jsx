import Modal from "./modal.jsx";
import Icon from "../accesories/icon";
import Logo from "../../../public/image/Logo.png";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { authAPI } from "../../lib/api.js";

function ForgetPassword({ handleCloseModal }) {
	const [email, setEmail] = useState("");
	const [loading, setLoading] = useState(false);
	const [message, setMessage] = useState({ type: '', text: '' });
	const { t } = useTranslation();

	const handleChange = (e) => {
		setEmail(e.target.value);
	}
	
	const handleSendEmail = async () => {
		if (!email) {
			setMessage({ type: 'error', text: t('forget_password.email_required') || 'Por favor ingresa tu email' });
			return;
		}
		
		setLoading(true);
		setMessage({ type: '', text: '' });
		
		try {
			const response = await authAPI.forgotPassword(email);
			if (response.data) {
				setMessage({ 
					type: 'success', 
					text: t('forget_password.email_sent') || 'Se ha enviado un correo con instrucciones para restablecer tu contraseña' 
				});
				setTimeout(() => handleCloseModal(), 3000);
			}
		} catch (error) {
			console.error(error);
			// Aunque haya error, mostramos mensaje de éxito por seguridad (no revelar si el email existe)
			setMessage({ 
				type: 'success', 
				text: t('forget_password.email_sent') || 'Si el correo existe, recibirás instrucciones para restablecer tu contraseña' 
			});
		}
		setLoading(false);
	};

	return (
		<Modal>
			<div onClick={handleCloseModal}>
				<div onClick={(e) => e.stopPropagation()} className="p-4 text-center mx-auto" style={{ maxWidth: '400px' }}>
					<button onClick={handleCloseModal} className="btn btn-icon position-absolute" style={{ top: '1rem', right: '1rem' }}>
						<Icon iconName="x" />
					</button>
					<div className="mb-4">
						<div className="position-relative d-inline-block">
							<div 
								className="position-absolute top-50 start-50 translate-middle rounded-circle"
								style={{ width: '100px', height: '100px', background: 'linear-gradient(135deg, var(--primary-500), var(--gold-500))', filter: 'blur(20px)', opacity: 0.4 }}
							></div>
							<img src={Logo} alt="Logo de la empresa" className="position-relative" style={{ width: '80px', height: '80px', zIndex: 10 }} />
						</div>
					</div>
					<h3 className="h5 fw-bold text-gradient mb-2">
						{t('forget_password.title') || 'Recuperar contraseña'}
					</h3>
					<p className="small mb-4" style={{ color: 'rgba(255,255,255,0.6)' }}>
						{t('forget_password.description') || 'Ingresa tu correo electrónico y te enviaremos instrucciones para restablecer tu contraseña'}
					</p>

					<div className="d-flex flex-column gap-3">
						<div className="text-start form-group-premium">
							<label htmlFor="email" className="form-label small fw-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>
								{t('forget_password.email') || 'Correo electrónico'}
							</label>
							<input
								name="email"
								type="email"
								placeholder="ejemplo@sportify.com"
								value={email}
								onChange={handleChange}
								className="form-control form-control-premium"
							/>
						</div>
						
						{message.text && (
							<p className={`small p-3 rounded-3 mb-0 ${message.type === 'success' ? 'alert-success-premium' : 'alert-danger-premium'}`}>
								{message.text}
							</p>
						)}
						
						<button onClick={handleSendEmail} disabled={loading} className="btn btn-gold w-100">
							{loading ? (t('forget_password.sending') || 'Enviando...') : (t('forget_password.send') || 'Enviar')}
						</button>
					</div>
					
					<button onClick={handleCloseModal} className="btn btn-link mt-3 small" style={{ color: 'rgba(255,255,255,0.5)' }}>
						{t('forget_password.back_to_login') || 'Volver al inicio de sesión'}
					</button>
				</div>
			</div>
		</Modal>
	);
}

export default ForgetPassword;
