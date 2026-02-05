import { useContext, useEffect, useState, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { ComplexContext } from "../../contexts/complex-context";

import Icon from "../accesories/icon";
import CreateActivity from "../modals/create-activity";
import { getHourIndex } from "../../lib/helpers";
import { DaysColumns, Hours } from "../../lib/const";

function Calendar() {
  const [showAddActivityModal, setShowAddActivityModal] = useState(false);
  const [selectedComplex, setSelectedComplex] = useState(null);

  const { t } = useTranslation();

  const { rawComplexes } = useContext(ComplexContext);

  // Actualizar el complejo seleccionado cuando cambian los datos
  useEffect(() => {
    if (selectedComplex?.cuit) {
      const complexToUpdate = rawComplexes.find((complex) => complex.cuit === selectedComplex.cuit);
      if (complexToUpdate) {
        setSelectedComplex(complexToUpdate);
      }
    }
  }, [rawComplexes, selectedComplex?.cuit]);

  const handleSelectComplex = useCallback((event) => {
    const complexToSelect = rawComplexes.find((complex) => complex.cuit === event.target.value);
    setSelectedComplex(complexToSelect || null);
  }, [rawComplexes]);

  const handleAddModal = useCallback(() => {
    setShowAddActivityModal((prev) => !prev);
  }, []);

  // Colores para las actividades (memoizado)
  const activityColors = useMemo(() => [
    'linear-gradient(135deg, #8b5cf6, #6366f1)',
    'linear-gradient(135deg, #f59e0b, #d97706)',
    'linear-gradient(135deg, #10b981, #059669)',
    'linear-gradient(135deg, #ef4444, #dc2626)',
    'linear-gradient(135deg, #3b82f6, #2563eb)',
    'linear-gradient(135deg, #ec4899, #db2777)',
  ], []);

  const getActivityStyle = useCallback((activity) => {
    if (!activity) return {};
    const colorIndex = activity.activityName.length % activityColors.length;
    return {
      background: activityColors[colorIndex],
      color: '#fff',
      fontWeight: '600',
      fontSize: '0.75rem',
      textShadow: '0 1px 2px rgba(0,0,0,0.2)',
      borderRadius: '6px',
      margin: '2px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
    };
  }, [activityColors]);

  return (
    <div className="h-100 d-flex flex-column p-4">
      {/* Header */}
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <h1 className="h3 fw-bold text-gradient mb-1">📅 {t('sidebar.activities')}</h1>
          <p className="text-white-50 small mb-0">Gestiona los horarios y actividades de tu sede</p>
        </div>
        <div className="d-flex align-items-center gap-3">
          <div className="glass-card px-3 py-2">
            <select 
              name="complex" 
              onChange={handleSelectComplex} 
              className="form-select form-select-premium border-0 bg-transparent"
              style={{ minWidth: '200px' }}
              defaultValue=""
            >
              <option value="" disabled>🏢 Seleccionar sede</option>
              {rawComplexes.map((complex) => (
                <option key={complex.cuit} value={complex.cuit}>{complex.title}</option>
              ))}
            </select>
          </div>
          <button 
            onClick={handleAddModal} 
            disabled={!selectedComplex?.cuit}
            className="btn btn-gold d-flex align-items-center gap-2"
          >
            <Icon iconName="plus" width={18} />
            Nueva actividad
          </button>
        </div>
      </div>

      {/* Leyenda de días */}
      <div className="d-flex gap-2 mb-3">
        {DaysColumns.map((day, index) => (
          <div 
            key={index}
            className="flex-grow-1 text-center py-2 px-3 rounded-3"
            style={{ 
              background: 'var(--glass-bg)',
              border: '1px solid var(--glass-border)'
            }}
          >
            <span className="fw-semibold text-white small">{t(`activities.${day}`)}</span>
          </div>
        ))}
      </div>

      {/* Calendario */}
      <div className="flex-grow-1 glass-card p-0 overflow-hidden">
        <div className="h-100 overflow-auto scrollbar-premium">
          <table className="activities-table w-100">
            <thead>
              <tr>
                <th className="activities-time-header">
                  <span className="d-flex align-items-center gap-2">
                    <span>🕐</span>
                    <span>{t('activities.schedule')}</span>
                  </span>
                </th>
                {DaysColumns.map((day, index) => (
                  <th key={index} className="activities-day-header">
                    {t(`activities.${day}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Hours.map((hour, rowIndex) => (
                <tr key={rowIndex} className="activities-row">
                  <td className="activities-time-cell">
                    <span className="badge-premium badge-ghost">{hour}</span>
                  </td>
                  {DaysColumns.map((_, colIndex) => {
                    const activity = selectedComplex?.activities?.find(
                      (activity) =>
                        activity.dayOfWeek === colIndex + 1 &&
                        getHourIndex(activity.startTime) <= rowIndex &&
                        getHourIndex(activity.endTime) > rowIndex
                    );
                    const isStart = activity && getHourIndex(activity.startTime) === rowIndex;
                    return (
                      <td
                        key={colIndex}
                        className="activities-cell"
                        style={activity ? getActivityStyle(activity) : {}}
                      >
                        {isStart && activity && (
                          <div className="d-flex flex-column">
                            <span className="fw-bold">{activity.activityName}</span>
                            <span style={{ fontSize: '0.65rem', opacity: 0.9 }}>
                              {activity.startTime} - {activity.endTime}
                            </span>
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info Card */}
      {!selectedComplex?.cuit && (
        <div className="text-center py-5">
          <div className="glass-card d-inline-block p-5">
            <div className="mb-3">
              <span style={{ fontSize: '4rem' }}>🏋️</span>
            </div>
            <h4 className="text-white fw-bold mb-2">Selecciona una sede</h4>
            <p className="text-white-50 small mb-0">
              Elige una sede del menú desplegable para ver y gestionar sus actividades
            </p>
          </div>
        </div>
      )}

      {showAddActivityModal && <CreateActivity handleAddModal={handleAddModal} cuit={selectedComplex?.cuit} />}
    </div>
  );
}

export default Calendar;
