import { useState, useEffect } from "react";
import Logo from "../../../public/image/Logo.png";

const ChatbotChat = () => {
	const [messages, setMessages] = useState([]);
	const [inputText, setInputText] = useState("");

	useEffect(() => {
		setMessages([
			{
				text: "¡Hola! Soy Sportify Chatbot. ¿En qué puedo ayudarte?. Escribe la palabra inicio",
				sender: "bot",
			},
		]);
	}, []);

	const handleInputChange = (e) => {
		setInputText(e.target.value);
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		const userMessage = inputText.trim().toLowerCase();

		let botResponse = "";

		if (userMessage === "inicio") {
			botResponse =
				"Recuerda que la información que te puedo brindar es sobre membresías. ¿En qué tipo de membresía estás interesado?, escribe la palabra membresia para poder recibir informacion";
		} else if (userMessage === "adios") {
			botResponse = "¡Adiós! Espero haberte ayudado.";
		} else if (userMessage.includes("membresia")) {
			botResponse = {
				text: "Elige una membresía:",
				buttons: [
					{
						label: "Gold",
						value: "gold",
						description: "Acceso completo a todas las instalaciones.",
						price: "$100/mes",
					},
					{
						label: "Black",
						value: "black",
						description: "Acceso limitado a ciertas instalaciones.",
						price: "$75/mes",
					},
					{
						label: "Platinum",
						value: "platinum",
						description: "Acceso ilimitado y beneficios exclusivos.",
						price: "$150/mes",
					},
				],
			};
		} else {
			botResponse =
				"Lo siento, en ese tema no puedo ayudarte. Por favor, contacta al soporte técnico que se encuentra en el menú lateral.";
		}

		setMessages([
			...messages,
			{ text: inputText, sender: "user" },
			{ text: botResponse, sender: "bot" },
		]);
		setInputText("");
	};

	const handleButtonClick = (button) => {
		const { label, description, price } = button;
		setMessages([
			...messages,
			{ text: label, sender: "user" },
			{ text: `Descripción: ${description}`, sender: "bot" },
			{ text: `Precio: ${price}`, sender: "bot" },
		]);
	};

	return (
		<div className="d-flex flex-column h-100">
			<div 
				className="d-flex align-items-center gap-3 p-3 border-bottom"
				style={{ 
					borderColor: 'rgba(255,255,255,0.1)', 
					background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2), transparent)' 
				}}
			>
				<div className="position-relative">
					<div 
						className="position-absolute top-50 start-50 translate-middle rounded-circle"
						style={{ 
							width: '48px', 
							height: '48px', 
							background: 'var(--primary-500)',
							filter: 'blur(10px)',
							opacity: 0.5
						}}
					></div>
					<img src={Logo} alt="Sportify Logo" className="rounded-circle position-relative" style={{ width: '40px', height: '40px' }} />
				</div>
				<div>
					<h6 className="mb-0 fw-semibold text-white">Asistente Sportify</h6>
					<small className="d-flex align-items-center gap-1" style={{ color: 'rgba(255,255,255,0.6)' }}>
						<span className="rounded-circle animate-pulse-glow" style={{ width: '8px', height: '8px', background: '#34d399' }}></span>
						Siempre disponible
					</small>
				</div>
			</div>
			<div className="flex-grow-1 overflow-auto p-3 scrollbar-premium">
				{messages.map((message, index) => (
					<div
						key={index}
						className={`d-flex gap-2 mb-3 ${message.sender === 'bot' ? 'justify-content-start' : 'justify-content-end'}`}
					>
						{message.sender === "bot" && (
							<img src={Logo} alt="Bot Logo" className="rounded-circle flex-shrink-0" style={{ width: '24px', height: '24px' }} />
						)}
						<div 
							className="px-3 py-2 rounded-3"
							style={{ 
								maxWidth: '80%',
								background: message.sender === 'bot' 
									? 'rgba(255,255,255,0.1)' 
									: 'linear-gradient(135deg, var(--primary-600), var(--primary-500))',
								color: 'white',
								borderTopLeftRadius: message.sender === 'bot' ? '4px' : undefined,
								borderTopRightRadius: message.sender !== 'bot' ? '4px' : undefined
							}}
						>
							{typeof message.text === "object" ? (
								<>
									<p className="mb-2">{message.text.text}</p>
									<div className="d-flex flex-wrap gap-2">
										{message.text.buttons.map((button, btnIndex) => (
											<button
												key={btnIndex}
												onClick={() => handleButtonClick(button)}
												className="btn btn-sm"
												style={{ 
													fontSize: '0.75rem',
													background: 'rgba(255,255,255,0.2)',
													color: 'white',
													border: 'none'
												}}
											>
												{button.label}
											</button>
										))}
									</div>
								</>
							) : (
								<p className="mb-0 small">{message.text}</p>
							)}
						</div>
					</div>
				))}
			</div>
			<div className="p-3 border-top" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
				<form onSubmit={handleSubmit} className="d-flex gap-2">
					<input
						type="text"
						placeholder="Escribe tu mensaje..."
						value={inputText}
						onChange={handleInputChange}
						className="form-control form-control-premium flex-grow-1"
						style={{ fontSize: '0.875rem' }}
					/>
					<button type="submit" className="btn btn-gold">
						Enviar
					</button>
				</form>
			</div>
		</div>
	);
};

export default ChatbotChat;
