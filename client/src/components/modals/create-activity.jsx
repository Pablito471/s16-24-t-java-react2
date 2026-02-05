import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";

import Icon from "../accesories/icon";
import Modal from "./modal";
import Select from "../accesories/select";

import { ActivitiySchema } from "../../lib/zod-schemas";
import { capitalize } from "../../lib/helpers";
import { DaysColumns, Hours } from "../../lib/const";
import { ComplexContext } from "../../contexts/complex-context";
import LoadingSpinner from "../login/loading-spinner";
import { workoutSessionsAPI } from "../../lib/api";

function CreateActivity({ handleAddModal, cuit, complexId }) {
  const [bgColor, setBgColor] = useState("#CCF5D1");
  const [activity, setActivity] = useState({});
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(false);

  const { handleRefresh, rawComplexes } = useContext(ComplexContext);
  const { t } = useTranslation();

  // Obtener el complexId basado en el cuit
  const getComplexId = () => {
    const complex = rawComplexes.find(c => c.cuit === cuit);
    return complex?.id;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setActivity({ ...activity, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { activityName, startTime, endTime, dayOfWeek } = activity;
    setErrors([]);

    try {
      if (startTime >= endTime) {
        setErrors([{
          path: ["start_time"],
          code: "invalid_times"
        }]);
        setLoading(false);
        return;
      }

      const currentComplexId = getComplexId();
      if (!currentComplexId) {
        setErrors([{ path: ["complex"], code: "not_found" }]);
        setLoading(false);
        return;
      }

      const newActivity = {
        complexId: currentComplexId,
        activityName: capitalize(activityName),
        startTime: startTime,
        endTime: endTime,
        dayOfWeek: parseInt(dayOfWeek),
        color: bgColor
      };

      const response = await workoutSessionsAPI.create(newActivity);
      if (response.data) {
        setErrors([]);
        setLoading(false);
        handleRefresh();
        handleAddModal();
      }
    }
    catch (error) {
      console.log(error);
      setErrors([{ path: ['general'], code: 'server_error' }]);
      setLoading(false);
    }
  };

  const handleBgColor = (e) => {
    setBgColor(e.target.value);
  };

  return (
    <Modal>
      <div onClick={(e) => e.stopPropagation()}>
        <div className="modal-header-premium d-flex align-items-center justify-content-between p-4 border-bottom" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
          <h2 className="h5 fw-bold text-gradient mb-0">{t("select.title")}</h2>
          <button onClick={handleAddModal} className="btn btn-icon">
            <Icon iconName="x" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} action="" className="modal-body-premium p-4">
          <div className="form-group-premium mb-3">
            <label htmlFor="activityName" className="form-label small fw-medium" style={{ color: 'rgba(255,255,255,0.8)' }}>{t("select.activity_name")}</label>
            <div className="d-flex gap-2">
              <input onChange={handleChange} type="text" name="activityName" placeholder={t("select.activity")} className="form-control form-control-premium flex-grow-1" />
              <input type="color" value={bgColor} onChange={handleBgColor} name="color" className="form-control form-control-color rounded-3" style={{ width: '50px', height: '42px', padding: '4px' }} />
            </div>
          </div>
          
          <div className="row g-3 mb-3">
            <div className="col-6">
              <Select htmlFor={"startTime"} id={"start_time"} label={t("select.start_time")} firstOption={t("select.choose_time")} options={Hours} handleChange={handleChange} />
            </div>
            <div className="col-6">
              <Select htmlFor={"endTime"} id={"end_time"} label={t("select.end_time")} firstOption={t("select.choose_time")} options={Hours} handleChange={handleChange} />
            </div>
          </div>
          
          <div className="mb-3">
            <Select htmlFor={"dayOfWeek"} id={"day_of_week"} label={t("select.day_of_week")} firstOption={t("select.choose_day")} options={DaysColumns} handleChange={handleChange} optionValue={true} />
          </div>
          
          {errors.length > 0 && (
            <div className="alert-danger-premium p-3 rounded-3 mb-3">
              {errors.map((error, index) => (
                <p key={index} className="text-danger small mb-1">{`*${t(`select.${error.path[0]}`)} ${t(`select.errors.${error.code}`)?.toLowerCase() || 'Error'}`}</p>
              ))}
            </div>
          )}
          
          <div className="modal-footer-premium d-flex justify-content-end pt-3 border-top" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
            <button type="submit" disabled={loading} className="btn btn-gold">
              {loading ? "Guardando..." : t("select.add")}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  )
}

export default CreateActivity