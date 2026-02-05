import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./router.jsx";

// Bootstrap 5
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Custom Premium Styles
import "./index.css";

// Fonts
import '@fontsource-variable/nunito';
import '@fontsource-variable/nunito-sans';
import '@fontsource-variable/assistant';


import "./lib/i18n";
import I18nWrapper from "./lib/i18nWrapper.jsx";
import { LoginProvider } from "./contexts/login-context.jsx";
import { ComplexProvider } from "./contexts/complex-context.jsx";

const root = createRoot(document.getElementById("root"))

root.render(
	<I18nWrapper>
		<LoginProvider>
			<ComplexProvider>
				<RouterProvider router={router} />
			</ComplexProvider>
		</LoginProvider>
	</I18nWrapper>
);


