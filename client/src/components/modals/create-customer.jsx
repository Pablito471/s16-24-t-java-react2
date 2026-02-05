import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import Modal from "./modal.jsx";
import { CUSTOMERS_DATA, DISCOUNTS, MEMBERSHIP, PAYMENT_METHODS } from "../../lib/const.js";
import InputCreateModal from "../accesories/input-create-modal.jsx";
import Icon from "../accesories/icon.jsx";
import { ComplexContext } from "../../contexts/complex-context.jsx";
import { addDaysToDate } from "../../lib/helpers.js";
import { CustomerScheme } from "../../lib/zod-schemas.js";
import LoadingSpinner from "../login/loading-spinner.jsx";
import { customersAPI, membershipsAPI } from "../../lib/api.js";


const CreateCustomer = ({ handleCreateModal, handleRefresh }) => {
	const [customer, setCustomer] = useState({});
	const [selectedComplex, setSelectedComplex] = useState(null);
	const [activities, setActivities] = useState([]);
	const [loading, setLoading] = useState(false);
	const [errors, setErrors] = useState([]);

	const { rawComplexes } = useContext(ComplexContext);
	const { t } = useTranslation();

	useEffect(() => {
		if (selectedComplex) {
			const activities = selectedComplex.activities?.map(({ activityName }) => activityName) || [];
			const uniqueActivities = Array.from(new Set(activities))
			setActivities(uniqueActivities);
		}
	}, [selectedComplex]);

	const handleChange = (e) => {
		const { name, value } = e.target;
		if (name === CUSTOMERS_DATA.city || name === CUSTOMERS_DATA.postalCode || name === CUSTOMERS_DATA.street) {
			setCustomer({ ...customer, address: { ...customer.address, [name]: value } });
		} else if (name === CUSTOMERS_DATA.membership || name === CUSTOMERS_DATA.membershipType) {
			setCustomer({ ...customer, [name]: value });
		} else {
			setCustomer({ ...customer, [name]: value });
		}
	};

	const handleSelectedComplex = (e) => {
		const { value } = e.target;
		const [selectedcomplex] = rawComplexes.filter((complex) => complex.cuit === value);
		setSelectedComplex(selectedcomplex);
	}

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setErrors([]);

		// Mapear al formato esperado por el backend
		const newCustomer = {
			firstName: customer.firstName,
			lastName: customer.lastName,
			email: customer.email,
			dni: customer.dni,
			phoneNumber: customer.phoneNumber,
			birthDate: customer.birthDate,
			sports: customer.sport,
			address: customer.address,
			membershipType: customer.membershipType
		};

		try {
			const response = await customersAPI.create(newCustomer);
			if (response.data) {
				handleRefresh();
				setLoading(false);
				handleCreateModal();
			}
		} catch (error) {
			console.log(error);
			setErrors([{ path: ['general'], code: 'server_error' }]);
			setLoading(false);
		}
	};

	return (
		<Modal>
			<div onClick={(e) => e.stopPropagation()}>
				<div className="modal-header-premium">
					<h2 className="modal-title-premium">
						<span className="icon-container icon-purple">👤</span>
						{t("create_customer.title")}
					</h2>
					<button onClick={handleCreateModal} className="btn btn-icon btn-icon-danger">
						<Icon iconName="x" />
					</button>
				</div>
				
				<div className="modal-body-premium scrollbar-premium">
					<form onSubmit={handleSubmit}>
						<div className="row g-3 mb-4">
							<div className="col-12 col-md-3 d-flex align-items-center justify-content-center">
								<div className="position-relative">
									<div 
										className="position-absolute top-50 start-50 translate-middle rounded-circle"
										style={{ 
											width: '100px', 
											height: '100px', 
											background: 'linear-gradient(135deg, var(--primary-500), var(--gold-500))',
											filter: 'blur(20px)',
											opacity: 0.3
										}}
									></div>
									<img 
										src="/image/ProfileImagePlaceholder.png" 
										alt="imagen por defeceto de usuario" 
										loading="lazy" 
										className="avatar-premium avatar-xl position-relative"
									/>
								</div>
							</div>
							<div className="col-12 col-md-3">
								<InputCreateModal htmlFor="startDate" type="date" handleChange={handleChange} label={t("create_customer.start_date")} />
							</div>
							<div className="col-12 col-md-3">
								<div className="form-group-premium">
									<label htmlFor="complex" className="form-label-premium">{t('create_customer.complex')}</label>
									<select name="sport" onChange={handleSelectedComplex} className="form-select form-select-premium" defaultValue="">
										<option value="" disabled>{t("create_customer.select_complex")}</option>
										{rawComplexes.map((complex) => (
											<option key={complex.title} value={complex.cuit}>{complex.title}</option>
										))}
									</select>
								</div>
							</div>
							<div className="col-12 col-md-3">
								<div className="form-group-premium">
									<label htmlFor="discount" className="form-label-premium">{t('create_customer.discount')}</label>
									<select name="discount" onChange={handleChange} className="form-select form-select-premium" defaultValue="">
										<option value="" disabled>{t("create_customer.discount")}</option>
										{DISCOUNTS.map((category) => (
											<option key={category} value={category}>{category}</option>
										))}
									</select>
								</div>
							</div>
						</div>

						<div className="row g-3 mb-4">
							<div className="col-12 col-md-4">
								<InputCreateModal htmlFor="firstName" type="text" handleChange={handleChange} label={t("create_customer.first_name")} />
							</div>
							<div className="col-12 col-md-4">
								<InputCreateModal htmlFor="lastName" type="text" handleChange={handleChange} label={t("create_customer.last_name")} />
							</div>
							<div className="col-12 col-md-4">
								<InputCreateModal htmlFor="birthDate" type="date" handleChange={handleChange} label={t("create_customer.birth_date")} />
							</div>
							<div className="col-12 col-md-4">
								<InputCreateModal htmlFor="dni" type="text" handleChange={handleChange} label={t("create_customer.dni")} />
							</div>
							<div className="col-12 col-md-4">
								<InputCreateModal htmlFor="email" type="email" handleChange={handleChange} label={t("create_customer.email")} />
							</div>
							<div className="col-12 col-md-4">
								<InputCreateModal htmlFor="phoneNumber" type="text" handleChange={handleChange} label={t("create_customer.phone_number")} />
							</div>
							<div className="col-12 col-md-4">
								<InputCreateModal htmlFor="city" type="text" handleChange={handleChange} label={t("create_customer.city")} />
							</div>
							<div className="col-12 col-md-4">
								<InputCreateModal htmlFor="street" type="text" handleChange={handleChange} label={t("create_customer.street")} />
							</div>
							<div className="col-12 col-md-4">
								<InputCreateModal htmlFor="postalCode" type="text" handleChange={handleChange} label={t("create_customer.postal_code")} />
							</div>
						</div>

						<div className="row g-3">
							<div className="col-12 col-md-4">
								<div className="form-group-premium">
									<label htmlFor="sport" className="form-label-premium">{t('create_customer.sport')}</label>
									<select name="sport" onChange={handleChange} disabled={!selectedComplex} className="form-select form-select-premium" defaultValue="">
										<option value="" disabled>{t("create_customer.sport")}</option>
										{activities.map((activityName) => (<option key={activityName} value={activityName}>{activityName}</option>))}
									</select>
								</div>
							</div>
							<div className="col-12 col-md-4">
								<div className="form-group-premium">
									<label htmlFor="membershipType" className="form-label-premium">{t('create_customer.membership')}</label>
									<select name="membershipType" onChange={handleChange} disabled={!selectedComplex} className="form-select form-select-premium" defaultValue="">
										<option value="" disabled>{t("create_customer.membership")}</option>
										{MEMBERSHIP.map((category) => (
											<option key={category} value={category}>{category}</option>
										))}
									</select>
								</div>
							</div>
							<div className="col-12 col-md-4">
								<div className="form-group-premium">
									<label htmlFor="paymentMethod" className="form-label-premium">{t('create_customer.payment_method')}</label>
									<select name="paymentMethod" onChange={handleChange} disabled={!selectedComplex} className="form-select form-select-premium" defaultValue="">
										<option value="" disabled>{t("create_customer.payment_method")}</option>
										{PAYMENT_METHODS.map((category) => (
											<option key={category} value={category}>{t(`create_customer.${category}`)}</option>
										))}
									</select>
								</div>
							</div>
						</div>

						{errors.length > 0 && (
							<div className="mt-4 p-3 rounded-3" style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
								{errors.map((error, index) => (
									<p key={index} className="mb-0 small" style={{ color: '#f87171' }}>{`*${t(`create_employee.${error.path[0]}`)} ${t(`create_employee.errors.${error.code}`)?.toLowerCase()}`}</p>
								))}
							</div>
						)}
					</form>
				</div>
				
				<div className="modal-footer-premium">
					<button type="button" onClick={handleCreateModal} className="btn btn-ghost">
						{t("settings.cancel") || "Cancelar"}
					</button>
					<button type="submit" onClick={handleSubmit} disabled={loading} className="btn btn-premium-success">
						{loading ? <span className="d-flex align-items-center gap-2"><LoadingSpinner /> {t("create_customer.saving") || "Guardando..."}</span> : t("create_customer.save")}
					</button>
				</div>
			</div>
		</Modal>
	);
};

export default CreateCustomer;
