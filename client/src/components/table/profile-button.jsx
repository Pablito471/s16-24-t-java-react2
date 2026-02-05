import { useState } from "react";
import Icon from "../accesories/icon";
import ProfileMenu from "./profile-menu";

function ProfileButton({ handleLogOut }) {
	const [isClicked, setIsClicked] = useState(false);

	const handleClick = () => {
		setIsClicked(!isClicked);
	};
	return (
		<div className="position-relative">
			{isClicked && (
				<div
					className="position-fixed top-0 start-0 w-100 h-100"
					style={{ zIndex: 1000 }}
					onClick={(e) => {
						e.stopPropagation();
						handleClick();
					}}
				/>
			)}
			<button 
				onClick={handleClick}
				className="btn btn-icon"
			>
				<Icon iconName="profile" width={24} />
			</button>
			{isClicked && (
				<ProfileMenu handleClick={handleClick} handleLogOut={handleLogOut} />
			)}
		</div>
	);
}

export default ProfileButton;
