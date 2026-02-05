import { useTranslation } from "react-i18next";
import Icon from "../accesories/icon";
import Modal from "./modal";
import { useState } from "react";
import InputCreateModal from "../accesories/input-create-modal";
import { EMPLOYEES_DATA, STAFF_CATEGORIES } from "../../lib/const";
import { EmployeeScheme } from "../../lib/zod-schemas";
import LoadingSpinner from "../login/loading-spinner";
import { employeesAPI } from "../../lib/api";

function CreateEmployee({ handleCreateModal, handleRefresh }) {
  const [errors, setErrors] = useState([]);
  const [employee, setEmployee] = useState({});
  const [loading, setLoading] = useState(false);

  const { t } = useTranslation();

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === EMPLOYEES_DATA.city || name === EMPLOYEES_DATA.postalCode || name === EMPLOYEES_DATA.street) {
      setEmployee({ ...employee, address: { ...employee.address, [name]: value } });
    } else if (name === EMPLOYEES_DATA.staff || name === EMPLOYEES_DATA.salary) {
      setEmployee({ ...employee, [name]: name === 'salary' ? parseFloat(value) : value });
    } else {
      setEmployee({ ...employee, [name]: value });
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors([]);
    
    // Mapear al formato esperado por el backend
    const newEmployee = {
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email,
      dni: employee.dni,
      phoneNumber: employee.phoneNumber,
      birthDate: employee.birthDate,
      salary: employee.salary,
      staffType: employee.staff,
      address: employee.address
    };

    try {
      const response = await employeesAPI.create(newEmployee);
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
  }

  return (
    <Modal>
      <div onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-premium">
          <h2 className="modal-title-premium">
            <span className="icon-container icon-purple">👨‍💼</span>
            {t("create_employee.title")}
          </h2>
          <button onClick={handleCreateModal} className="btn btn-icon btn-icon-danger">
            <Icon iconName="x" />
          </button>
        </div>
        
        <div className="modal-body-premium scrollbar-premium">
          <form onSubmit={handleSubmit}>
            <div className="row g-3 mb-4">
              <div className="col-12 col-md-4 d-flex align-items-center justify-content-center">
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
                  <img src="/image/ImagePlaceHolder.png" alt="imagen por defeceto del complejo" className="avatar-premium avatar-xl position-relative" />
                </div>
              </div>
              <div className="col-12 col-md-4">
                <InputCreateModal htmlFor="startDate" type="date" handleChange={handleChange} label={t("create_employee.start_date")} />
              </div>
              <div className="col-12 col-md-4">
                <div className="form-group-premium">
                  <label className="form-label-premium">{t("create_employee.staff_type")}</label>
                  <select name="staff" onChange={handleChange} className="form-select form-select-premium" defaultValue="">
                    <option value="" disabled>{t("create_employee.select_staff")}</option>
                    {STAFF_CATEGORIES.map((category) => (
                      <option key={category} value={category}>{t(`create_employee.${category}`)}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            <div className="row g-3">
              <div className="col-12 col-md-4">
                <InputCreateModal htmlFor="firstName" type="text" handleChange={handleChange} label={t("create_employee.first_name")} />
              </div>
              <div className="col-12 col-md-4">
                <InputCreateModal htmlFor="lastName" type="text" handleChange={handleChange} label={t("create_employee.last_name")} />
              </div>
              <div className="col-12 col-md-4">
                <InputCreateModal htmlFor="birthDate" type="date" handleChange={handleChange} label={t("create_employee.birth_date")} />
              </div>
              <div className="col-12 col-md-4">
                <InputCreateModal htmlFor="dni" type="text" handleChange={handleChange} label={t("create_employee.dni")} />
              </div>
              <div className="col-12 col-md-4">
                <InputCreateModal htmlFor="email" type="email" handleChange={handleChange} label={t("create_employee.email")} />
              </div>
              <div className="col-12 col-md-4">
                <InputCreateModal htmlFor="phoneNumber" type="text" handleChange={handleChange} label={t("create_employee.phone_number")} />
              </div>
              <div className="col-12 col-md-4">
                <InputCreateModal htmlFor="street" type="text" handleChange={handleChange} label={t("create_employee.street")} />
              </div>
              <div className="col-12 col-md-4">
                <InputCreateModal htmlFor="postalCode" type="text" handleChange={handleChange} label={t("create_employee.postal_code")} />
              </div>
              <div className="col-12 col-md-4">
                <InputCreateModal htmlFor="city" type="text" handleChange={handleChange} label={t("create_employee.city")} />
              </div>
              <div className="col-12 col-md-4">
                <InputCreateModal htmlFor="salary" type="number" handleChange={handleChange} label={t("create_employee.salary")} />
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
            {loading ? <span className="d-flex align-items-center gap-2"><LoadingSpinner /> {t("create_employee.saving") || "Guardando..."}</span> : t("create_employee.save")}
          </button>
        </div>
      </div>
    </Modal>
  )
}

export default CreateEmployee