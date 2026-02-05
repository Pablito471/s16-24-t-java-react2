import { createPortal } from 'react-dom';

const Modal = ({ children, closeCallback }) => {
	const backgroundClick = (e) => {
		e.stopPropagation();
		if (closeCallback) {
			closeCallback();
		}
	};

	return createPortal(
		<div className="modal-overlay-premium" onClick={backgroundClick}>
			<div className="modal-content-premium" onClick={(e) => e.stopPropagation()}>
				{children}
			</div>
		</div>,
		document.body
	);
};

export default Modal;
