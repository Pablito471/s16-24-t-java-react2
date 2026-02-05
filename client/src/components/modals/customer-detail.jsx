import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import Modal from "./modal.jsx";
import { CUSTOMERS_DATA, MEMBERSHIP, PAYMENT_METHODS } from "../../lib/const.js";
import InputCreateModal from "../accesories/input-create-modal.jsx";
import Icon from "../accesories/icon.jsx";
import { ComplexContext } from "../../contexts/complex-context.jsx";
import { CustomerScheme } from "../../lib/zod-schemas.js";
import { customersAPI } from "../../lib/api.js";


const CustomerDetail = ({ handleEditModal, handleRefresh, customerToEdit }) => {
	const [customer, setCustomer] = useState({});
	const [selectedComplex, setSelectedComplex] = useState(null);
	const [editable, setEditable] = useState(true);
	const [activities, setActivities] = useState([]);
	const [errors, setErrors] = useState([]);

	const { rawComplexes } = useContext(ComplexContext);
	const { t } = useTranslation();

	useEffect(() => {
		if (customerToEdit) {
			setCustomer(customerToEdit);
		}
		if (selectedComplex) {
			const activities = selectedComplex.activities.map(({ activityName }) => activityName);
			const uniqueActivities = Array.from(new Set(activities))
			setActivities(uniqueActivities);
		}
	}, [selectedComplex, customerToEdit]);
	const handleChange = (e) => {
		const { name, value } = e.target;
		if (name === CUSTOMERS_DATA.city || name === CUSTOMERS_DATA.postalCode || name === CUSTOMERS_DATA.street) {
			setCustomer({ ...customer, personalInfo: { ...customer.personalInfo, address: { ...customer.personalInfo?.address, [name]: value } } });
		} else if (name === CUSTOMERS_DATA.membership) {
			const memberships = customer.memberships || [];
			memberships[0] = { ...memberships[0], [name]: value };
			setCustomer({ ...customer, memberships });
		} else if (name === CUSTOMERS_DATA.sport) {
			setCustomer({ ...customer, [name]: value });
		} else if (name === CUSTOMERS_DATA.membershipType) {
			const memberships = customer.memberships || [];
			memberships[0] = { ...memberships[0], [name]: value };
			setCustomer({ ...customer, memberships });
		} else {
			setCustomer({ ...customer, personalInfo: { ...customer.personalInfo, [name]: value } });
		}
	};

	const handleSelectedComplex = (e) => {
		const { value } = e.target;
		const [selectedcomplex] = rawComplexes.filter((complex) => complex.cuit === value);
		setSelectedComplex(selectedcomplex);
	}
	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			const updateData = {
				firstName: customer.personalInfo?.firstName,
				lastName: customer.personalInfo?.lastName,
				email: customer.personalInfo?.email,
				phoneNumber: customer.personalInfo?.phoneNumber,
				birthDate: customer.personalInfo?.birthDate,
				sports: customer.sports,
				status: customer.status,
				address: customer.personalInfo?.address
			};
			const response = await customersAPI.update(customer.id, updateData);
			if (response.data) {
				handleRefresh();
				handleEditModal();
			}
		} catch (error) {
			console.log(error);
		}
	};

	const handleEdit = () => {
		setEditable(!editable);
	}

	const handleDelete = async () => {
		try {
			const response = await customersAPI.delete(customer.id);
			if (response.data) {
				handleRefresh();
				handleEditModal();
			}
		} catch (error) {
			console.log(error);
		}
	}

	return (
		<Modal>
			<div onClick={(e) => e.stopPropagation()}>
				<div className="modal-header-premium d-flex align-items-center justify-content-between p-4 border-bottom" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
					<h2 className="h5 fw-bold text-gradient mb-0">{t("customer_detail.title")}</h2>
					<div className="d-flex align-items-center gap-2">
						<button 
							className="btn btn-icon"
							style={{ display: editable ? 'flex' : 'none' }}
							onClick={handleEdit}
						>
							<Icon iconName="pencil" />
						</button>
						<button onClick={handleEditModal} className="btn btn-icon">
							<Icon iconName="x" />
						</button>
					</div>
				</div>
				
				<form onSubmit={handleSubmit} action="" className="modal-body-premium p-4 overflow-auto scrollbar-premium" style={{ maxHeight: '60vh' }}>
					<div className="row g-3 mb-4">
						<div className="col-12 col-md-4 d-flex flex-column align-items-center justify-content-center">
							<div className="position-relative">
								<div 
									className="position-absolute top-0 start-0 w-100 h-100 rounded-circle"
									style={{ background: 'linear-gradient(135deg, var(--primary-500), var(--gold-500))', filter: 'blur(15px)', opacity: 0.3 }}
								></div>
								<img src="/image/ProfileImagePlaceholder.png" alt="imagen por defeceto de usuario" loading="lazy" className="rounded-circle position-relative" style={{ width: '96px', height: '96px', objectFit: 'cover', border: '2px solid rgba(255,255,255,0.2)' }} />
							</div>
						</div>
						<div className="col-12 col-md-4">
							<InputCreateModal value={customerToEdit?.personalInfo?.startDate || ''} editable={true} htmlFor="startDate" type="date" handleChange={handleChange} label={t("create_customer.start_date")} />
						</div>
						<div className="col-12 col-md-4">
							<div className="form-group-premium">
								<label htmlFor="complex" className="form-label small fw-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>{t('create_customer.complex')}</label>
								<select disabled={editable} name="sport" onChange={handleSelectedComplex} className="form-select form-select-premium">
									<option value="" defaultValue disabled>{t("create_customer.select_complex")}</option>
									{rawComplexes.map((complex) => (
										<option key={complex.title} value={complex.cuit}>{complex.title}</option>
									))}
								</select>
							</div>
						</div>
					</div>
					<div className="row g-3 mb-4">
						<div className="col-12 col-md-6 col-lg-4"><InputCreateModal value={customerToEdit?.personalInfo?.firstName || ''} editable={editable} htmlFor="firstName" type="text" handleChange={handleChange} label={t("create_customer.first_name")} /></div>
						<div className="col-12 col-md-6 col-lg-4"><InputCreateModal value={customerToEdit?.personalInfo?.lastName || ''} editable={editable} htmlFor="lastName" type="text" handleChange={handleChange} label={t("create_customer.last_name")} /></div>
						<div className="col-12 col-md-6 col-lg-4"><InputCreateModal value={customerToEdit?.personalInfo?.birthDate || ''} editable={editable} htmlFor="birthDate" type="date" handleChange={handleChange} label={t("create_customer.birth_date")} /></div>
						<div className="col-12 col-md-6 col-lg-4"><InputCreateModal value={customerToEdit?.personalInfo?.dni || ''} editable={editable} htmlFor="dni" type="text" handleChange={handleChange} label={t("create_customer.dni")} /></div>
						<div className="col-12 col-md-6 col-lg-4"><InputCreateModal value={customerToEdit?.personalInfo?.email || ''} editable={editable} htmlFor="email" type="email" handleChange={handleChange} label={t("create_customer.email")} /></div>
						<div className="col-12 col-md-6 col-lg-4"><InputCreateModal value={customerToEdit?.personalInfo?.address?.city || ''} editable={editable} htmlFor="city" type="text" handleChange={handleChange} label={t("create_customer.city")} /></div>
						<div className="col-12 col-md-6 col-lg-4"><InputCreateModal value={customerToEdit?.personalInfo?.address?.street || ''} editable={editable} htmlFor="street" type="text" handleChange={handleChange} label={t("create_customer.street")} /></div>
						<div className="col-12 col-md-6 col-lg-4"><InputCreateModal value={customerToEdit?.personalInfo?.address?.postalCode || ''} editable={editable} htmlFor="postalCode" type="text" handleChange={handleChange} label={t("create_customer.postal_code")} /></div>
						<div className="col-12 col-md-6 col-lg-4"><InputCreateModal value={customerToEdit?.personalInfo?.phoneNumber || ''} editable={editable} htmlFor="phoneNumber" type="text" handleChange={handleChange} label={t("create_customer.phone_number")} /></div>
					</div>
					<div className="row g-3">
						<div className="col-12 col-md-4">
							<div className="form-group-premium">
								<label htmlFor="sport" className="form-label small fw-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>{t('create_customer.sport')}</label>
								<select name="sport" onChange={handleChange} disabled={!selectedComplex || editable} className="form-select form-select-premium">
									{activities.length === 0 ? (<option value={customerToEdit?.sports || ''} defaultValue>{customerToEdit?.sports || ''}</option>) : (<option value="" disabled>{customerToEdit?.sports || ''}</option>)}
									{activities.map((activityName) => (<option key={activityName} value={activityName}>{activityName}</option>))}
								</select>
							</div>
						</div>
						<div className="col-12 col-md-4">
							<div className="form-group-premium">
								<label htmlFor="membershipType" className="form-label small fw-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>{t('create_customer.membership')}</label>
								<select name="membershipType" onChange={handleChange} disabled={!selectedComplex || editable} className="form-select form-select-premium">
									{activities.length === 0 ? (<option value={customerToEdit?.memberships?.[0]?.membershipType || ''} defaultValue>{customerToEdit?.memberships?.[0]?.membershipType || 'BASIC'}</option>) : (<option value="" disabled>{customerToEdit?.memberships?.[0]?.membershipType || 'BASIC'}</option>)}
									{MEMBERSHIP.map((category) => (
										<option key={category} value={category}>{category}</option>
									))}
								</select>
							</div>
						</div>
						<div className="col-12 col-md-4">
							<div className="form-group-premium">
								<label htmlFor="paymentMethod" className="form-label small fw-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>{t('create_customer.payment_method')}</label>
								<select name="paymentMethod" onChange={handleChange} disabled={!selectedComplex || editable} className="form-select form-select-premium">
									<option value="" defaultValue disabled>{t("create_customer.payment_method")}</option>
									{PAYMENT_METHODS.map((category) => (
										<option key={category} value={category}>{t(`create_customer.${category}`)}</option>
									))}
								</select>
							</div>
						</div>
					</div>

					{errors.length > 0 && (
						<div className="mt-3 p-3 rounded-3 alert-danger-premium">
							{errors.map((error, index) => (
								<p key={index} className="text-danger small mb-1">{`*${t(`create_employee.${error.path[0]}`)} ${t(`create_employee.errors.${error.code}`)?.toLowerCase()}`}</p>
							))}
						</div>
					)}
				</form>
				
				<div className="modal-footer-premium d-flex align-items-center justify-content-between p-4 border-top" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
					<button onClick={handleDelete} type="button" className="btn btn-premium-danger">{t("customer_detail.delete") || "Dar de baja"}</button>
					<div className="d-flex align-items-center gap-2">
						<button onClick={handleEdit} type="button" disabled={editable} className="btn btn-ghost">{t("complex_detail.save")}</button>
						<button onClick={handleSubmit} type="submit" disabled={!editable} className="btn btn-premium-success">{t("complex_detail.edit_confirm")}</button>
					</div>
				</div>
			</div>
		</Modal>
	);
};

export default CustomerDetail;


