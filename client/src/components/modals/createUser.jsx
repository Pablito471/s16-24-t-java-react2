import { useEffect, useState } from "react";
import isEmail from "validator/lib/isEmail";
import axios from "axios";

import { useTranslation } from "react-i18next";

import Modal from "./modal.jsx";

const ciudades = [
	{ id: 1, name: "Buenos Aires" },
	{ id: 2, name: "CABA" },
	{ id: 3, name: "Catamarca" },
	{ id: 4, name: "Chaco" },
	{ id: 5, name: "Chubut" },
	{ id: 6, name: "Córdoba" },
	{ id: 7, name: "Corrientes" },
	{ id: 8, name: "Entre Ríos" },
	{ id: 9, name: "Formosa" },
	{ id: 10, name: "Jujuy" },
	{ id: 11, name: "La Pampa" },
	{ id: 12, name: "La Rioja" },
	{ id: 13, name: "Mendoza" },
	{ id: 14, name: "Misiones" },
	{ id: 15, name: "Neuquén" },
	{ id: 16, name: "Río Negro" },
	{ id: 17, name: "Salta" },
	{ id: 18, name: "San Juan" },
	{ id: 19, name: "San Luis" },
	{ id: 20, name: "Santa Cruz" },
	{ id: 21, name: "Santa Fe" },
	{ id: 22, name: "Santiago del Estero" },
	{ id: 23, name: "Tierra del Fuego" },
	{ id: 24, name: "Tucumán" },
];

const payments = [
	{
		id: 1, name: "Efectivo",
	},
	{
		id: 2, name: "Tarjeta",
	},
	{
		id: 3, name: "Transferencia",
	},
	{
		id: 4, name: "Nose que mas",
	}
]

const descuentos = [
	{ id: 0, name: "Sin descuento" },
	{ id: 1, name: "Descuento1" },
	{ id: 2, name: "Descuento2" },
	{ id: 3, name: "Descuento3" },
]

const deportes = [
	//  actividades (esta hardcodeado)
	{
		id: "football1",
		name: "Football 111111111",
	},
	{
		id: "football2",
		name: "Football 222222222",
	},
	{
		id: "natacion1",
		name: "Natacion 111111111",
	},
	{
		id: "natacion2",
		name: "Natacion 222222222",
	},
];

const subscriptions = [
	//  subscripciones (esta hardcodeado)
	{
		id: "mes",
		name: "Mensual",
	}
];

const FormOption = ({ data }) => {
	return <option value={data.id}>{data.name}</option>;
};

// Para componentes invalidos usar estos estilos:  border-red-400 border-[1px]
const InputData = ({
	type,
	required,
	onChanged,
	name,
	placeholder,
}) => {
	return (
		<div>
			<label>{placeholder}</label>
			<div>
				<input
					type={type}
					name={name}
					placeholder={""}
					required={required | true}
					onChange={(e) => onChanged(name, e)}
				/>
			</div>
		</div>
	);
};

const Selectable = ({
	name,
	forForm,
	required,
	onChanged,
	selectableArray,
	placeholder,
	t,
}) => {
	return (
		<div>
			<label>
				{placeholder}
			</label>
			<div>
				<select
					name={name}
					form={forForm}
					required={required | true}
					onChange={(e) => onChanged(name, e)}
					defaultValue={"DEFAULT"}
				>
					<option disabled value="DEFAULT">
						{t("createUserModal.elegirSelectable")}
					</option>
					{selectableArray.map((element, key) => {
						return <FormOption data={element} key={key} />;
					})}
				</select>
			</div>
		</div>
	);
};

const CreateUser = ({ closeCallback }) => {
	const [firstname, setFirstName] = useState("");
	const [lastname, setLastname] = useState("");
	const [phone, setPhone] = useState("");
	const [birthDate, setBirthdate] = useState("");
	const [dni, setDNI] = useState("");
	const [email, setEmail] = useState("");
	const [activity, setActivity] = useState("");
	const [subscription, setSubscription] = useState("");
	const [city, setCity] = useState("");
	const [cp, setCP] = useState("");
	const [address, setAddress] = useState("");

	const [canSubmit, setCanSubmit] = useState(false);

	const { t } = useTranslation();

	const submitActivity = async ({ }) => {
		const { data } = await axios.post("", {

		})
	}

	const onSubmit = async (e) => { // En esta funcion se envian los datos al backend
		e.preventDefault();
		if (canSubmit == true) {
			const { data } = await axios.post(
				"/api/customers",
				{
					firstName: firstname,
					lastName: lastname,
					phoneNumber: phone,
					email,
					dni,
					birthDate,
					city: ciudades[city-1]?.name || '',
					postalCode: cp,
					street: address
				},
				{
					headers: {
						"Authorization": `Bearer ${localStorage.getItem("sportify_jwt_access") || "NO-TENEMOS-TOKEN"}`,
						"Content-Type": "Application/json",
					},
				},
			);
			console.log("Estos datos devuelve el backend:");
			console.log(data);
		} else {
			console.log("Hay datos que faltan por completar o se rellenaron mal");
		}
	};

	const onChanged = (type, event) => {
		const value = event.target.value;
		if (type == "email") {
			setEmail(value);
		} else if (type == "birthDate") {
			console.log(value)
			setBirthdate(value);
		} else if (type == "dni") {
			setDNI(value);
		} else if (type == "firstname") {
			setFirstName(value);
		} else if (type == "lastname") {
			setLastname(value);
		} else if (type == "activity") {
			setActivity(value);
		} else if (type == "subscription") {
			setSubscription(value);
		} else if (type == "phone") {
			setPhone(value)
		} else if (type == "city") {
			setCity(value)
		} else if (type == "cp") {
			setCP(value)
		} else if (type == "address") {
			setAddress(value)
		}
	};

	useEffect(() => {
		if (isEmail(email) == true &&
			firstname.length >= 3 &&
			lastname.length >= 3 &&
			phone.length >= 8 &&
			birthDate.length >= 6 &&
			String(dni).length >= 6 &&
			activity.length >= 1 &&
			subscription.length >= 1 &&
			city > 0 &&
			address.length >= 5 &&
			cp.length >= 3) {
			setCanSubmit(true)
		} else {
			setCanSubmit(false)
		}
	}, [email, firstname, lastname, phone, birthDate, dni, activity, subscription, city, address, cp])
	//
	return (
		<Modal closeCallback={closeCallback}>
			<div onClick={(e) => e.stopPropagation()}>
				<form
					action=""
					method="post"
					id="createAlumno"
				>
					<InputData
						type="text"
						placeholder={t("createUserModal.firstname")}
						required={true}
						name={"firstname"}
						onChanged={onChanged}
					/>
					<InputData
						type="text"
						placeholder={t("createUserModal.lastname")}
						required={true}
						name={"lastname"}
						onChanged={onChanged}
					/>
					<InputData
						type="text"
						placeholder={t("createUserModal.dni")}
						required={true}
						name={"dni"}
						onChanged={onChanged}
					/>
					<InputData
						type="date"
						placeholder={t("createUserModal.fechaNacimiento")}
						required={true}
						name={"birthDate"}
						onChanged={onChanged}
					/>
					<InputData
						type="text"
						placeholder={t("createUserModal.email")}
						required={true}
						name={"email"}
						onChanged={onChanged}
					/>
					<InputData
						type="text"
						placeholder={t("createUserModal.telContacto")}
						required={true}
						name={"phone"}
						onChanged={onChanged}
					/>

					<Selectable
						placeholder={t("createUserModal.ciudad")}
						name={"city"}
						forForm={"createAlumno"}
						required={true}
						onChanged={onChanged}
						selectableArray={ciudades}
						t={t}
					/>

					<InputData
						type="text"
						placeholder={t("createUserModal.cp")}
						required={true}
						name={"cp"}
						onChanged={onChanged}
					/>

					<InputData
						type="text"
						placeholder={t("createUserModal.direccion")}
						required={true}
						name={"address"}
						onChanged={onChanged}
					/>
				</form>

			</div>
			<div onClick={(e) => e.stopPropagation()}>
				<div>
					<Selectable
						placeholder={t("createUserModal.seleccionarActividad")}
						name={"activity"}
						forForm={"createAlumno"}
						required={true}
						onChanged={onChanged}
						selectableArray={deportes}
						t={t}
					/>
					<Selectable
						placeholder={t("createUserModal.seleccionarSubscripcion")}
						name={"subscription"}
						forForm={"createAlumno"}
						required={true}
						onChanged={onChanged}
						selectableArray={subscriptions}
						t={t}
					/>
					<Selectable
						placeholder={t("createUserModal.seleccionarDescuento")}
						name={"descuento"}
						forForm={"createAlumno"}
						required={true}
						onChanged={onChanged}
						selectableArray={descuentos}
						t={t}
					/>
				</div>
			</div>
			<div onClick={(e) => e.stopPropagation()}>
				<div>
					<input
						type="button"
						disabled={!canSubmit}
						onClick={onSubmit}
						value={t("createUserModal.guardar")}
					/>
					<input
						type="button"
						value={t("createUserModal.cancelar")}
						onClick={() => closeCallback()}
					/>
					<p style={{ display: canSubmit ? 'none' : 'block' }}>
						{t("createUserModal.completarAviso")}
					</p>
				</div>

			</div>
		</Modal>
	);
};

export { Selectable, InputData };

export default CreateUser;
