import { useEffect, useContext, useCallback } from "react";
import { LoginContext } from "./contexts/login-context.jsx";
import Home from "../src/components/home/home.jsx";
import Login from "./components/login/login.jsx";
import LoadingSpinner from "./components/login/loading-spinner.jsx";

function App() {
	const { isLogged, handleIsLogged, isLogin } = useContext(LoginContext);
	
	useEffect(() => {
		const loggedInStatus = localStorage.getItem("sportify_jwt_access");
		if (loggedInStatus) {
			handleIsLogged(loggedInStatus);
		}
	}, [handleIsLogged]);


	return (
		<div className="min-vh-100" style={{ background: 'linear-gradient(135deg, var(--dark-950) 0%, var(--dark-900) 50%, var(--dark-950) 100%)' }}>
			{!isLogin && !isLogged && <Login />}
			{isLogin && !isLogged && <LoadingSpinner size={90} text={"Iniciando sesión..."}/>}
			{isLogged && <Home />}
		</div>
	);
}

export default App;
