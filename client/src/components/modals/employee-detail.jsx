import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import Modal from "./modal";
import Icon from "../accesories/icon";
import InputCreateModal from "../accesories/input-create-modal";

import { EMPLOYEES_DATA } from "../../lib/const";
import { EmployeeScheme } from "../../lib/zod-schemas";
import { employeesAPI } from "../../lib/api";

function EmployeeDetail({ handleEditModal, handleRefresh, employeeToEdit }) {
  const [errors, setErrors] = useState([]);
  const [employee, setEmployee] = useState({});
  const [editable, setEditable] = useState(true);

  const { t } = useTranslation();

  useEffect(() => {
    if (employeeToEdit) {
      setEmployee(employeeToEdit);
    }
  }, [employeeToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === EMPLOYEES_DATA.city || name === EMPLOYEES_DATA.postalCode || name === EMPLOYEES_DATA.street) {
      setEmployee({ ...employee, personalInfo: { ...employee.personalInfo, address: { ...employee.personalInfo.address, [name]: value } } });
    } else if (name === EMPLOYEES_DATA.staff || name === EMPLOYEES_DATA.salary) {
      setEmployee({ ...employee, [name]: value });
    } else {
      setEmployee({ ...employee, personalInfo: { ...employee.personalInfo, [name]: value } });
    }
  }

  const handleEdit = () => {
    setEditable(!editable);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const updateData = {
        firstName: employee.personalInfo?.firstName,
        lastName: employee.personalInfo?.lastName,
        email: employee.personalInfo?.email,
        phoneNumber: employee.personalInfo?.phoneNumber,
        birthDate: employee.personalInfo?.birthDate,
        salary: employee.salary,
        staffType: employee.staffType,
        status: employee.status,
        address: employee.personalInfo?.address
      };
      const response = await employeesAPI.update(employee.id, updateData);
      if (response.data) {
        handleRefresh();
        handleEditModal();
      }
    } catch (error) {
      console.log(error);
    }
  }

  const handleDelete = async () => {
    try {
      const response = await employeesAPI.delete(employee.id);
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
      <div 
        onClick={(e) => e.stopPropagation()} 
        className="modal-content-premium d-flex flex-column overflow-hidden mx-3"
        style={{ maxWidth: '900px', width: '100%', maxHeight: '90vh' }}
      >
        {/* Header */}
        <div className="modal-header-premium d-flex align-items-center justify-content-between p-4 border-bottom" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <div className="d-flex align-items-center gap-3">
            <div className="d-flex align-items-center justify-content-center rounded-3" style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, var(--primary-500), var(--primary-600))' }}>
              <Icon iconName="user" className="text-white" />
            </div>
            <h2 className="h5 fw-bold text-white mb-0">{t("employee_detail.title")}</h2>
          </div>
          <div className="d-flex align-items-center gap-2">
            <button 
              style={{ display: editable ? 'flex' : 'none' }} 
              onClick={handleEdit}
              className="btn btn-icon"
            >
              <Icon iconName="pencil" />
            </button>
            <button 
              onClick={handleEditModal}
              className="btn btn-icon"
            >
              <Icon iconName="x" />
            </button>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="modal-body-premium flex-grow-1 overflow-auto scrollbar-premium p-4">
          {/* Profile Section */}
          <div className="d-flex flex-column flex-md-row gap-4 mb-4">
            <div className="d-flex flex-column align-items-center gap-3">
              <div className="rounded-4 overflow-hidden" style={{ width: '128px', height: '128px', border: '2px solid rgba(255,255,255,0.1)', boxShadow: '0 10px 25px rgba(0,0,0,0.3)' }}>
                <img 
                  src="/image/ImagePlaceHolder.png" 
                  alt="imagen por defeceto del complejo" 
                  className="w-100 h-100"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <InputCreateModal editable={true} value={employee?.personalInfo?.startDate} htmlFor="startDate" type="date" handleChange={handleChange} label={t("employee_detail.start_date")} />
              <span className="badge badge-premium-purple small">{t(`employee_detail.${employee?.staff}`)}</span>
            </div>
            
            {/* Form Fields */}
            <div className="flex-grow-1">
              <div className="row g-3">
                <div className="col-12 col-md-6"><InputCreateModal editable={editable} value={employee?.personalInfo?.firstName} htmlFor="firstName" type="text" handleChange={handleChange} label={t("employee_detail.first_name")} /></div>
                <div className="col-12 col-md-6"><InputCreateModal editable={editable} value={employee?.personalInfo?.lastName} htmlFor="lastName" type="text" handleChange={handleChange} label={t("employee_detail.last_name")} /></div>
                <div className="col-12 col-md-6"><InputCreateModal editable={editable} value={employee?.personalInfo?.birthDate} htmlFor="birthDate" type="date" handleChange={handleChange} label={t("employee_detail.birth_date")} /></div>
                <div className="col-12 col-md-6"><InputCreateModal editable={editable} value={employee?.personalInfo?.dni} htmlFor="dni" type="text" handleChange={handleChange} label={t("employee_detail.dni")} /></div>
                <div className="col-12 col-md-6"><InputCreateModal editable={editable} value={employee?.personalInfo?.email} htmlFor="email" type="email" handleChange={handleChange} label={t("employee_detail.email")} /></div>
                <div className="col-12 col-md-6"><InputCreateModal editable={editable} value={employee?.personalInfo?.address?.street} htmlFor="street" type="text" handleChange={handleChange} label={t("employee_detail.street")} /></div>
                <div className="col-12 col-md-6"><InputCreateModal editable={editable} value={employee?.personalInfo?.address?.postalCode} htmlFor="postalCode" type="text" handleChange={handleChange} label={t("employee_detail.postal_code")} /></div>
                <div className="col-12 col-md-6"><InputCreateModal editable={editable} value={employee?.personalInfo?.address?.city} htmlFor="city" type="text" handleChange={handleChange} label={t("employee_detail.city")} /></div>
                <div className="col-12 col-md-6"><InputCreateModal editable={editable} value={employee?.personalInfo?.phoneNumber} htmlFor="phoneNumber" type="text" handleChange={handleChange} label={t("employee_detail.phone_number")} /></div>
                <div className="col-12 col-md-6"><InputCreateModal editable={editable} value={employee?.salary} htmlFor="salary" type="number" handleChange={handleChange} label={t("employee_detail.salary")} /></div>
              </div>
            </div>
          </div>
          
          {/* Errors */}
          {errors.length > 0 && (
            <div className="mb-3 p-3 rounded-3 alert-danger-premium">
              {errors.map((error, index) => (
                <p key={index} className="text-danger small mb-1 d-flex align-items-center gap-2">
                  <span className="rounded-circle" style={{ width: '6px', height: '6px', background: '#ef4444' }}></span>
                  {`*${t(`create_employee.${error.path[0]}`)} ${t(`create_employee.errors.${error.code}`)?.toLowerCase()}`}
                </p>
              ))}
            </div>
          )}
        </form>
        
        {/* Footer Actions */}
        <div className="modal-footer-premium d-flex align-items-center justify-content-between p-4 border-top" style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(15, 23, 42, 0.5)' }}>
          <button 
            onClick={handleDelete} 
            type="button"
            className="btn btn-premium-danger"
          >
            <Icon iconName="trash" />
            {t("employee_detail.delete") || "Dar de baja"}
          </button>
          <div className="d-flex align-items-center gap-2">
            <button 
              onClick={handleEdit} 
              type="button" 
              disabled={editable}
              className="btn btn-ghost"
            >
              {t("employee_detail.cancel") || "Cancelar"}
            </button>
            <button 
              onClick={handleSubmit} 
              type="submit" 
              disabled={!editable}
              className="btn btn-gold"
            >
              <Icon iconName="check" />
              {t("employee_detail.edit_confirm")}
            </button>
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default EmployeeDetail