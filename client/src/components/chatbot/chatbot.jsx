import { useRef, useState } from "react";
import ChatbotChat from "./chatbot-chat";
import Icon from "../accesories/icon";

function Chatbot() {
	const [chatbotOpen, setChatbotOpen] = useState(false);
	const chatbotRef = useRef(null);

	const toggleChatbot = () => {
		setChatbotOpen((prev) => !prev);
	};

	return (
		<div className="position-fixed" style={{ bottom: '1.5rem', right: '1.5rem', zIndex: 1000 }}>
			{chatbotOpen && (
				<div 
					className="position-fixed top-0 start-0 w-100 h-100"
					style={{ zIndex: 999 }}
					onClick={(e) => {
						e.stopPropagation();
						setChatbotOpen(false)
					}}
				/>
			)}

			<button
				className="chatbot-fab"
				onClick={toggleChatbot}
			>
				{chatbotOpen ? (
					<Icon
						iconName="arrow_down"
						fill="none"
						stroke="currentColor"
						width="20"
					/>
				) : (
					<Icon iconName="bot" fill="none" stroke="currentColor" width="20" />
				)}
			</button>

			{chatbotOpen && (
				<div
					ref={chatbotRef}
					className="chatbot-window"
					style={{ bottom: '5rem', right: 0 }}
				>
					<ChatbotChat />
				</div>
			)}
		</div>
	);
}

export default Chatbot;
