import { useTranslation } from "react-i18next";
import Icon from "../accesories/icon";
import Modal from "./modal";
import { useContext, useEffect, useState } from "react";
import { ComplexContext } from "../../contexts/complex-context";
import InputCreateModal from "../accesories/input-create-modal";
import { COMPLEX_DATA } from "../../lib/const";
import { ComplexSchema } from "../../lib/zod-schemas";
import { complexesAPI } from "../../lib/api";

function ComplexDetail({ handleEditModal, complexToEdit }) {
  const [errors, setErrors] = useState([]);
  const [complex, setComplex] = useState({});
  const [editable, setEditable] = useState(true);

  const { t } = useTranslation();
  const { handleRefresh } = useContext(ComplexContext);

  useEffect(() => {
    const [city, postalCode, street] = complexToEdit.address.split(",");
    const parsedComplex = {
      ...complexToEdit,
      address: {
        city: city.trim(),
        postalCode: postalCode.trim(),
        street: street.trim()
      }
    }
    if (complexToEdit) {
      setComplex(parsedComplex);
    }
    setEditable(true);
  }, [])

  const handleEdit = () => {
    setEditable(!editable);
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === COMPLEX_DATA.city || name === COMPLEX_DATA.postalCode || name === COMPLEX_DATA.street) {
      setComplex({ ...complex, address: { ...complex.address, [name]: value } });
    } else {
      setComplex({ ...complex, [name]: value });
    }
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const updateData = {
        title: complex.title,
        cuit: complex.cuit,
        apertureDate: complex.apertureDate,
        phoneNumber: complex.phoneNumber,
        address: complex.address
      };
      const response = await complexesAPI.update(complex.id, updateData);
      if (response.data) {
        handleRefresh();
        handleEditModal();
      }
    } catch (error) {
      console.log(error);
      setErrors([{ path: ['general'], code: 'server_error' }]);
    }
  }

  return (
    <Modal>
      <div onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-premium d-flex align-items-center justify-content-between p-4 border-bottom" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <h2 className="h5 fw-bold text-gradient mb-0">{t("complex_detail.title")}</h2>
          <div className="d-flex align-items-center gap-2">
            <button style={{ display: editable ? 'flex' : 'none' }} onClick={handleEdit} className="btn btn-icon">
              <Icon iconName="pencil" />
            </button>
            <button onClick={handleEditModal} className="btn btn-icon">
              <Icon iconName="x" />
            </button>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} action="" className="modal-body-premium p-4 overflow-auto scrollbar-premium" style={{ maxHeight: '60vh' }}>
          <div className="d-flex flex-column flex-md-row gap-4 mb-4">
            <div className="d-flex flex-column align-items-center">
              <div className="position-relative">
                <div 
                  className="position-absolute top-0 start-0 w-100 h-100 rounded-3"
                  style={{ background: 'linear-gradient(135deg, var(--primary-500), var(--gold-500))', filter: 'blur(15px)', opacity: 0.3 }}
                ></div>
                <img src="/image/ImagePlaceHolder.png" alt="imagen por defeceto del complejo" className="rounded-3 position-relative" style={{ width: '112px', height: '112px', objectFit: 'cover', border: '2px solid rgba(255,255,255,0.2)' }} />
              </div>
            </div>
            <div className="flex-grow-1">
              <InputCreateModal editable={true} value={complex?.apertureDate} htmlFor="apertureDate" type="date" handleChange={handleChange} label={t("complex_detail.aperture_date")} />
            </div>
          </div>
          <div className="row g-3">
            <div className="col-12 col-md-6"><InputCreateModal editable={editable} value={complex?.title} htmlFor="title" type="text" handleChange={handleChange} label={t("complex_detail.title")} /></div>
            <div className="col-12 col-md-6"><InputCreateModal editable={editable} value={complex?.cuit} htmlFor="cuit" type="text" handleChange={handleChange} label={t("complex_detail.SSN")} /></div>
            <div className="col-12 col-md-6"><InputCreateModal editable={editable} value={complex?.address?.street} htmlFor="street" type="text" handleChange={handleChange} label={t("complex_detail.street")} /></div>
            <div className="col-12 col-md-6"><InputCreateModal editable={editable} value={complex?.address?.postalCode} htmlFor="postalCode" type="text" handleChange={handleChange} label={t("complex_detail.postal_code")} /></div>
            <div className="col-12 col-md-6"><InputCreateModal editable={editable} value={complex?.address?.city} htmlFor="city" type="text" handleChange={handleChange} label={t("complex_detail.city")} /></div>
            <div className="col-12 col-md-6"><InputCreateModal editable={editable} value={complex?.phoneNumber} htmlFor="phoneNumber" type="text" handleChange={handleChange} label={t("complex_detail.phone_number")} /></div>
          </div>
          {errors.length > 0 && (
            <div className="mt-3 p-3 rounded-3 alert-danger-premium">
              {errors.map((error, index) => (
                <p key={index} className="text-danger small mb-1">{`*${t(`create_complex.${error.path[0]}`)} ${t(`create_complex.errors.${error.code}`)?.toLowerCase()}`}</p>
              ))}
            </div>
          )}
        </form>
        
        <div className="modal-footer-premium d-flex align-items-center justify-content-end gap-2 p-4 border-top" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <button onClick={handleEdit} type="button" disabled={editable} className="btn btn-ghost">{t("complex_detail.save")}</button>
          <button onClick={handleSubmit} type="submit" disabled={!editable} className="btn btn-gold">{t("complex_detail.edit_confirm")}</button>
        </div>
      </div>
    </Modal>
  )
}

export default ComplexDetail