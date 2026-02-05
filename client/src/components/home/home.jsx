import Sidebar from "../sidebar/sidebar.jsx";
import Footer from "../footer/footer.jsx";
import { Outlet } from "react-router-dom";
import { useLocation } from "react-router-dom";
import Chatbot from "../chatbot/chatbot.jsx";
import { PATHS } from "../../lib/const.js";

function Home() {

	const { pathname } = useLocation();

	return (
		<div className="min-vh-100 d-flex flex-column">
			<div className="d-flex flex-grow-1" style={{ position: 'relative', zIndex: 1 }}>
				<Sidebar />
				<main className="flex-grow-1 overflow-auto scrollbar-premium" style={{ position: 'relative', zIndex: 1 }}>
					<Outlet context={pathname}/>
				</main>
			</div>
			{pathname !== PATHS.ACTIVITIES && <Chatbot />}
			<Footer />
		</div>
	);
}

export default Home;
