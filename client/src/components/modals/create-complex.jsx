import { useTranslation } from "react-i18next";
import Icon from "../accesories/icon";
import Modal from "./modal";
import { useContext, useState } from "react";
import { ComplexContext } from "../../contexts/complex-context";
import InputCreateModal from "../accesories/input-create-modal";
import { COMPLEX_DATA } from "../../lib/const";
import { ComplexSchema } from "../../lib/zod-schemas";
import LoadingSpinner from "../login/loading-spinner";
import { complexesAPI } from "../../lib/api";

function CreateComplex({ handleCreateModal }) {
  const [errors, setErrors] = useState([]);
  const [complex, setComplex] = useState({});
  const [loading, setLoading] = useState(false);

  const { t } = useTranslation();
  const { handleRefresh } = useContext(ComplexContext);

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
    setLoading(true);
    setErrors([]);

    // Mapear al formato esperado por el backend
    const newComplex = {
      title: complex.title,
      cuit: complex.cuit,
      apertureDate: complex.apertureDate,
      phoneNumber: complex.phoneNumber,
      address: complex.address
    };

    try {
      const response = await complexesAPI.create(newComplex);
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
        <div className="modal-header-premium d-flex align-items-center justify-content-between p-4 border-bottom" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <h2 className="h5 fw-bold text-gradient mb-0">{t("create_complex.header")}</h2>
          <button onClick={handleCreateModal} className="btn btn-icon">
            <Icon iconName="x" />
          </button>
        </div>
        
        <div className="modal-body-premium p-4 overflow-auto scrollbar-premium" style={{ maxHeight: '60vh' }}>
          <form onSubmit={handleSubmit} action="">
            <div className="d-flex flex-column align-items-center mb-4">
              <div className="position-relative">
                <div 
                  className="position-absolute top-0 start-0 w-100 h-100 rounded-3"
                  style={{ background: 'linear-gradient(135deg, var(--primary-500), var(--gold-500))', filter: 'blur(15px)', opacity: 0.3 }}
                ></div>
                <img src="/image/ImagePlaceHolder.png" alt="imagen por defeceto del complejo" className="rounded-3 position-relative" style={{ width: '112px', height: '112px', objectFit: 'cover', border: '2px solid rgba(255,255,255,0.2)' }} />
              </div>
            </div>
            <div className="row g-3">
              <div className="col-12 col-md-6 col-lg-4">
                <InputCreateModal htmlFor="apertureDate" type="date" handleChange={handleChange} label={t("create_complex.aperture_date")} />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <InputCreateModal htmlFor="title" type="text" handleChange={handleChange} label={t("create_complex.title")} />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <InputCreateModal htmlFor="cuit" type="text" handleChange={handleChange} label={t("create_complex.SSN")} />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <InputCreateModal htmlFor="street" type="text" handleChange={handleChange} label={t("create_complex.street")} />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <InputCreateModal htmlFor="postalCode" type="text" handleChange={handleChange} label={t("create_complex.postal_code")} />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <InputCreateModal htmlFor="city" type="text" handleChange={handleChange} label={t("create_complex.city")} />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <InputCreateModal htmlFor="phoneNumber" type="text" handleChange={handleChange} label={t("create_complex.phone_number")} />
              </div>
            </div>
            {errors.length > 0 && (
              <div className="mt-3 p-3 rounded-3 alert-danger-premium">
                {errors.map((error, index) => (
                  <p key={index} className="text-danger small mb-1">{`*${t(`create_complex.${error.path[0]}`)} ${t(`create_complex.errors.${error.code}`)?.toLowerCase()}`}</p>
                ))}
              </div>
            )}
          </form>
        </div>
        
        <div className="modal-footer-premium d-flex align-items-center justify-content-end gap-2 p-4 border-top" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <button type="button" onClick={handleCreateModal} className="btn btn-ghost">
            {t("settings.cancel") || "Cancelar"}
          </button>
          <button type="submit" onClick={handleSubmit} disabled={loading} className="btn btn-premium-success">
            {loading ? <span className="d-flex align-items-center gap-2"><LoadingSpinner /> {t("settings.saving") || "Guardando..."}</span> : t("create_complex.save")}
          </button>
        </div>
      </div>
    </Modal>
  )
}

export default CreateComplex