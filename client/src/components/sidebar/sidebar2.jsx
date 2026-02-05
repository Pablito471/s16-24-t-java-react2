import { useState } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { GrFormAdd } from "react-icons/gr";
import { MdModeEdit } from "react-icons/md";
import { IoMdTrash } from "react-icons/io";
import { IoSearchSharp } from "react-icons/io5";
import { IoStorefront } from "react-icons/io5";
import { IoPeople } from "react-icons/io5";
import { SiGoogleanalytics } from "react-icons/si";
import { BiDollar } from "react-icons/bi";

const Gap = () => {
	return <div></div>;
};

const SidebarButtonContainer = ({ name, children }) => {
	return (
		<div>
			<p>
				{name}
			</p>
			<Gap />
			<div>{children}</div>
		</div>
	);
};
const SidebarButton = ({ children, selected, name, icon }) => {
	const [opened, setOpened] = useState(false);
	const [hovered, setHovered] = useState(false);

	const onClick = () => {
		if (!children) {
			// Aca va la logica del boton normal
		} else {
			// Si es un boton que despliega mas botones:
			setOpened(!opened);
		}
	};

	const hoverFunct = (bool) => {
		setHovered(bool);
	};
	return (
		<div>
			<button
				onClick={onClick}
				onMouseEnter={() => hoverFunct(true)}
				onMouseLeave={() => hoverFunct(false)}
			>
				<div
					style={{
						opacity: selected === true || hovered === true ? 0.4 : 0
					}}
				/>
				<div>
					{icon ? <Gap /> : undefined}
					{children ? (
						<IoIosArrowForward
							style={{
								transform: opened === true ? 'rotate(90deg)' : 'rotate(0deg)'
							}}
						/>
					) : null}
					{children ? (
						<Gap />
					) : null}
					{icon ? (
						<icon.f
							iconName={icon.t}
							selected={selected === true || hovered === true}
						/>
					) : undefined}
					<Gap />
					<p>
						{name}
					</p>
				</div>
			</button>
			{opened === true ? (
				<div>
					{children}
				</div>
			) : undefined}
		</div>
	);
};

const Separator = () => {
	return <div></div>;
};

const IconType = ({ iconName, selected }) => {
	if (iconName === "store") {
		return <IoStorefront />;
	} else if (iconName === "add") {
		return <GrFormAdd />;
	} else if (iconName === "edit") {
		return <MdModeEdit />;
	} else if (iconName === "trash") {
		return <IoMdTrash />;
	} else if (iconName === "search") {
		return <IoSearchSharp />;
	} else if (iconName === "employes") {
		return <IoPeople />;
	} else if (iconName === "analytics") {
		return <SiGoogleanalytics />;
	} else if (iconName === "cash") {
		return <BiDollar />;
	}
	return <div></div>;
};

function Sidebar() {
	// TODO: Traducciones
	return (
		<div>
			<Separator />
			<SidebarButtonContainer name={"ADMINISTRACION"}>
				<SidebarButton name={"Sucursales"} icon={{ f: IconType, t: "store" }} />
				<SidebarButton
					name={"Empleados"}
					selected={false}
					icon={{ f: IconType, t: "employes" }}
				/>
				<SidebarButton
					name={"Metricas"}
					selected={false}
					icon={{ f: IconType, t: "analytics" }}
				>
					<SidebarButton
						name={"Dinero"}
						selected={false}
						icon={{ f: IconType, t: "cash" }}
					/>
					<SidebarButton
						name={"Boton01"}
						selected={false}
						icon={{ f: IconType, t: "add" }}
					/>
					<SidebarButton
						name={"Boton02"}
						selected={false}
						icon={{ f: IconType, t: "edit" }}
					/>
					<SidebarButton
						name={"Boton03"}
						selected={false}
						icon={{ f: IconType, t: "trash" }}
					/>
				</SidebarButton>
			</SidebarButtonContainer>
			<SidebarButtonContainer name={"NOSE QUE PONER"}>
				<SidebarButton name={"Sucursales"} icon={{ f: IconType, t: "store" }} />
				<SidebarButton
					name={"Empleados"}
					selected={false}
					icon={{ f: IconType, t: "employes" }}
				/>
			</SidebarButtonContainer>
		</div>
	);
}

export default Sidebar;
