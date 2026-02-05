import { useState, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import Box from "@mui/material/Box";
import MuiDrawer from "@mui/material/Drawer";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import HomeIcon from "@mui/icons-material/Home";
import GroupIcon from "@mui/icons-material/Group";
import ClassIcon from "@mui/icons-material/Class";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import HelpIcon from "@mui/icons-material/Help";
import { styled, useTheme } from "@mui/material/styles";
import Logo from "../../../public/image/Logo.png";

const drawerWidth = 240;

const openedMixin = (theme) => ({
	width: drawerWidth,
	transition: theme.transitions.create("width", {
		easing: theme.transitions.easing.sharp,
		duration: theme.transitions.duration.enteringScreen,
	}),
	overflowX: "hidden",
	background: "linear-gradient(180deg, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.98) 100%)",
	borderRight: "1px solid rgba(255, 255, 255, 0.05)",
	backdropFilter: "blur(20px)",
});

const closedMixin = (theme) => ({
	transition: theme.transitions.create("width", {
		easing: theme.transitions.easing.sharp,
		duration: theme.transitions.duration.leavingScreen,
	}),
	overflowX: "hidden",
	width: `calc(${theme.spacing(7)} + 1px)`,
	[theme.breakpoints.up("sm")]: {
		width: `calc(${theme.spacing(8)} + 1px)`,
	},
	background: "linear-gradient(180deg, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.98) 100%)",
	borderRight: "1px solid rgba(255, 255, 255, 0.05)",
	backdropFilter: "blur(20px)",
});

const Drawer = styled(MuiDrawer, {
	shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
	width: drawerWidth,
	flexShrink: 0,
	whiteSpace: "nowrap",
	boxSizing: "border-box",
	...(open && {
		...openedMixin(theme),
		"& .MuiDrawer-paper": openedMixin(theme),
	}),
	...(!open && {
		...closedMixin(theme),
		"& .MuiDrawer-paper": closedMixin(theme),
	}),
}));

function SideBar() {
	const theme = useTheme();
	const [open, setOpen] = useState(false);

	const { t } = useTranslation();

	const handleDrawerOpen = () => {
		setOpen(true);
	};

	const handleDrawerClose = () => {
		setOpen(false);
	};

	const handleOutsideClick = useCallback((event) => {
		if (open && event.target.closest(".MuiDrawer-root") === null) {
			setOpen(false);
		}
	}, [open]);

	useEffect(() => {
		if (open) {
			document.addEventListener("click", handleOutsideClick);
			return () => {
				document.removeEventListener("click", handleOutsideClick);
			};
		}
	}, [open, handleOutsideClick]);

	return (
		<Box sx={{ display: "flex" }}>
			<Drawer variant="permanent" open={open}>
				<div
					style={{ width: drawerWidth, height: '100vh', overflow: 'hidden' }}
				>
					<div style={{ paddingTop: '6rem', paddingLeft: '0.25rem', paddingRight: '0.25rem', display: 'flex', flexDirection: 'column' }}>
						<Box component="main" sx={{ flexGrow: 1, p: -1 }}>
							<ListItem
								color="inherit"
								aria-label="open drawer"
								onClick={handleDrawerOpen}
								edge="start"
								sx={{
									marginRight: 5,
									display: open ? "none" : "inherit",
									cursor: "pointer",
									borderRadius: "12px",
									"&:hover": {
										backgroundColor: "rgba(255, 255, 255, 0.05)",
									},
								}}
							>
								<MenuIcon sx={{ color: "rgba(255, 255, 255, 0.7)" }} />
							</ListItem>
							<ListItem
								onClick={handleDrawerClose}
								sx={{
									display: open ? "inherit" : "none",
									cursor: "pointer",
									borderRadius: "12px",
									"&:hover": {
										backgroundColor: "rgba(255, 255, 255, 0.05)",
									},
								}}
							>
								{theme.direction === "rtl" ? (
									<ChevronRightIcon sx={{ color: "rgba(255, 255, 255, 0.7)" }} />
								) : (
									<ChevronLeftIcon sx={{ color: "rgba(255, 255, 255, 0.7)" }} />
								)}
							</ListItem>
						</Box>
						<List>
							{/* Lista de elementos que se mantienen */}
							<Link to="/">
								<ListItem button sx={{
									borderRadius: "12px",
									margin: "4px 8px",
									"&:hover": {
										backgroundColor: "rgba(255, 255, 255, 0.05)",
									},
								}}>
									<ListItemIcon sx={{ color: "rgba(255, 255, 255, 0.7)", minWidth: 40 }}>
										<HomeIcon />
									</ListItemIcon>
									<ListItemText primary={t("sidebar.home")} sx={{ "& .MuiTypography-root": { color: "rgba(255, 255, 255, 0.8)", fontSize: "0.9rem" } }} />
								</ListItem>
							</Link>
							<Link to="/staff">
								<ListItem button sx={{
									borderRadius: "12px",
									margin: "4px 8px",
									"&:hover": {
										backgroundColor: "rgba(255, 255, 255, 0.05)",
									},
								}}>
									<ListItemIcon sx={{ color: "rgba(255, 255, 255, 0.7)", minWidth: 40 }}>
										<GroupIcon />
									</ListItemIcon>
									<ListItemText primary={t("sidebar.staff")} sx={{ "& .MuiTypography-root": { color: "rgba(255, 255, 255, 0.8)", fontSize: "0.9rem" } }} />
								</ListItem>
							</Link>
							<Link to="/activities">
								<ListItem button sx={{
									borderRadius: "12px",
									margin: "4px 8px",
									"&:hover": {
										backgroundColor: "rgba(255, 255, 255, 0.05)",
									},
								}}>
									<ListItemIcon sx={{ color: "rgba(255, 255, 255, 0.7)", minWidth: 40 }}>
										<ClassIcon />
									</ListItemIcon>
									<ListItemText primary={t("sidebar.activities")} sx={{ "& .MuiTypography-root": { color: "rgba(255, 255, 255, 0.8)", fontSize: "0.9rem" } }} />
								</ListItem>
							</Link>
							<Link to="/headquarters">
								<ListItem button sx={{
									borderRadius: "12px",
									margin: "4px 8px",
									"&:hover": {
										backgroundColor: "rgba(255, 255, 255, 0.05)",
									},
								}}>
									<ListItemIcon sx={{ color: "rgba(255, 255, 255, 0.7)", minWidth: 40 }}>
										<BusinessCenterIcon />
									</ListItemIcon>
									<ListItemText primary={t("sidebar.headquarters")} sx={{ "& .MuiTypography-root": { color: "rgba(255, 255, 255, 0.8)", fontSize: "0.9rem" } }} />
								</ListItem>
							</Link>
							<Link to="/technical-support">
								<ListItem button sx={{
									borderRadius: "12px",
									margin: "4px 8px",
									"&:hover": {
										backgroundColor: "rgba(255, 255, 255, 0.05)",
									},
								}}>
									<ListItemIcon sx={{ color: "rgba(255, 255, 255, 0.7)", minWidth: 40 }}>
										<HelpIcon />
									</ListItemIcon>
									<ListItemText primary={t("sidebar.technicalSupport")} sx={{ "& .MuiTypography-root": { color: "rgba(255, 255, 255, 0.8)", fontSize: "0.9rem" } }} />
								</ListItem>
							</Link>
						</List>
						<div
							style={{ marginTop: '10rem', height: '11rem', margin: '0 auto', padding: '1.25rem', display: open ? 'block' : 'none' }}
						>
							<div style={{ position: 'relative' }}>
								<div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgb(var(--color-30)), rgb(var(--color-0)))', borderRadius: '9999px', filter: 'blur(20px)', opacity: 0.3 }}></div>
								<img
									src={Logo}
									alt="Logo de la empresa"
									style={{ objectFit: 'contain', width: '100%', height: '100%', position: 'relative', zIndex: 10 }}
								/>
							</div>
						</div>
					</div>
				</div>
			</Drawer>
		</Box>
	);
}

export default SideBar;
