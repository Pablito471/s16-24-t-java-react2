import { useContext, useState } from "react";
import { LoginContext } from "../../contexts/login-context.jsx";
import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";
import { authAPI } from "../../lib/api.js";
import ForgetPassword from "../modals/forget-password.jsx";
import Logo from "../../../public/image/Logo.png";

function Login() {
	const [username, setUsername] = useState("admin@sportify.com");
	const [password, setPassword] = useState("admin123");
	const [showForgetPasswordModal, setShowForgetPasswordModal] = useState(false);
	const { handleLogin, handleIsLogged, setUser, setIsLogin } = useContext(LoginContext);

	const { t } = useTranslation();

	const handleUsernameChange = (e) => {
		setUsername(e.target.value);
	};

	const handlePasswordChange = (e) => {
		setPassword(e.target.value);
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		handleLogin();
		try {
			const { data } = await authAPI.login({
				email: username,
				password: password,
			});
			if (data.token) {
				setUser({ 
					id: data.user.id,
					email: data.user.email, 
					role: data.user.role,
					firstName: data.user.firstName,
					lastName: data.user.lastName
				});
				handleIsLogged(data.token);
			}
		} catch (error) {
			setIsLogin(false);
			Swal.fire({
				icon: "error",
				title: t("login.error_title") || "Error de inicio de sesión",
				text: error.response?.data?.message || t("login.error_message") || "Usuario o contraseña incorrectos",
			});
		}

		setUsername("");
		setPassword("");
	};

	const handleForgetPasswordClick = () => {
		setShowForgetPasswordModal(!showForgetPasswordModal);
	};

	return (
		<div className="login-container">
			{/* Background decorations */}
			<div className="position-absolute top-0 start-0 w-100 h-100 overflow-hidden" style={{ zIndex: 0 }}>
				<div 
					className="position-absolute animate-float" 
					style={{ 
						top: '-30%', 
						left: '-20%', 
						width: '60%', 
						height: '60%', 
						background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)',
						borderRadius: '50%',
						filter: 'blur(60px)'
					}}
				></div>
				<div 
					className="position-absolute animate-float" 
					style={{ 
						bottom: '-30%', 
						right: '-20%', 
						width: '60%', 
						height: '60%', 
						background: 'radial-gradient(circle, rgba(245, 158, 11, 0.1) 0%, transparent 70%)',
						borderRadius: '50%',
						filter: 'blur(60px)',
						animationDelay: '2s'
					}}
				></div>
			</div>
			
			<div className="login-card glass-card p-4 p-md-5">
				<div className="row g-4 align-items-center">
					{/* Logo section */}
					<div className="col-12 col-md-5 text-center border-end-md" style={{ borderRight: '1px solid rgba(255,255,255,0.1)' }}>
						<div className="position-relative d-inline-block mb-3">
							<div 
								className="position-absolute top-50 start-50 translate-middle rounded-circle"
								style={{ 
									width: '150px', 
									height: '150px', 
									background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.3), rgba(245, 158, 11, 0.2))',
									filter: 'blur(30px)'
								}}
							></div>
							<img src={Logo} alt="Logo" className="position-relative" style={{ width: '100px', height: '100px', objectFit: 'contain' }} />
						</div>
						<h1 className="h2 fw-bold text-gradient-gold mb-2">SportiFy</h1>
						<p className="text-white-50 small mb-3">Sistema de Gestión Deportiva Premium</p>
						<div className="d-flex gap-2 justify-content-center">
							<span className="badge-premium badge-success">✓ Seguro</span>
							<span className="badge-premium badge-info">⚡ Rápido</span>
						</div>
					</div>
					
					{/* Formulario */}
					<div className="col-12 col-md-7">
						<form className="d-flex flex-column gap-4" onSubmit={handleSubmit}>
							<div className="mb-2">
								<h2 className="h4 fw-bold text-white mb-1">Bienvenido de vuelta</h2>
								<p className="text-white-50 small mb-0">Ingresa tus credenciales para continuar</p>
							</div>
							
							<div className="form-group-premium">
								<label htmlFor="username" className="form-label-premium">
									Correo electrónico
								</label>
								<input
									id="username"
									name="username"
									type="text"
									autoComplete="username"
									required
									placeholder="tucorreo@email.com"
									value={username}
									onChange={handleUsernameChange}
									className="form-control form-control-premium"
								/>
							</div>
							
							<div className="form-group-premium">
								<label htmlFor="password" className="form-label-premium">
									Contraseña
								</label>
								<input
									id="password"
									name="password"
									type="password"
									autoComplete="current-password"
									required
									placeholder="••••••••"
									value={password}
									onChange={handlePasswordChange}
									className="form-control form-control-premium"
								/>
							</div>
							
							<div className="d-flex flex-column gap-3">
								<div className="d-flex align-items-center justify-content-between">
									<div className="form-check">
										<input
											id="remember_me"
											name="remember_me"
											type="checkbox"
											className="form-check-input"
											style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.2)' }}
										/>
										<label className="form-check-label text-white-50 small" htmlFor="remember_me">
											{t('login.remember_me')}
										</label>
									</div>
									<button
										type="button"
										onClick={handleForgetPasswordClick}
										className="btn btn-link p-0 text-decoration-none small"
										style={{ color: 'var(--primary-400)' }}
									>
										{t('login.forget_password')}
									</button>
								</div>
								
								<button type="submit" className="btn btn-gold w-100 py-3">
									<span className="d-flex align-items-center justify-content-center gap-2">
										🚀 {t('login.login')}
									</span>
								</button>
							</div>
						</form>
					</div>
				</div>
			</div>
			
			{/* Modal de recuperación de contraseña */}
			{showForgetPasswordModal && (
				<ForgetPassword handleCloseModal={handleForgetPasswordClick} />
			)}
		</div>
	);
}

export default Login;
