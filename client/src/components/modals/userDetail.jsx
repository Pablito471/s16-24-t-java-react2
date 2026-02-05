import React, { useState } from 'react';
import Modal from "./modal"
import defProfPic from "../../assets/defProfPic.png"

const UserDetail = ({ usuarioCorrecto, profile, handleProfileModal, userData }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(userData);
  const {
    nombreCompleto,
    fechaNacimiento,
    dni,
    deporte,
    tipoMembresia,
    tipoCuota,
    fechaVencimientoCuota,
    diasDesdeVencimiento,
    fechaAlta,
    correoElectronico,
    ciudad,
    direccion,
    CP,
    telefono
  } = usuarioCorrecto[0]

  console.log(usuarioCorrecto)

  const nomSeparado = nombreCompleto.split(" ")
  const apellido = nomSeparado.pop()
  const nombres = nomSeparado.join(" ")

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSaveClick = () => {
    setIsEditing(false);
  }; 

  return (
    <Modal>
    <button onClick={handleProfileModal}>✖</button>

    <div onClick={(e) => e.stopPropagation()}>
          <div>
          <img src={defProfPic}/>
          <h3>Fecha de alta</h3>
          <h3>{fechaAlta} </h3>
          </div>
        <div>
          <div>
            <label>Nombre</label>
            {isEditing ? (
              <input type="text" name="nombre" defaultValue={nombres} onChange={handleChange} />
            ) : (
              <p>{nombres}</p>
            )}
          </div>
          <div>
            <label>Apellido</label>
            {isEditing ? (
              <input type="text" name="apellido" defaultValue={apellido} onChange={handleChange} />
            ) : (
              <p>{apellido}</p>
            )}
          </div>
          <div>
            <label>Fecha de Nacimiento</label>
            {isEditing ? (
              <input type="date" name="fechaNacimiento" defaultValue={fechaNacimiento} onChange={handleChange} />
            ) : (
              <p>{fechaNacimiento}</p>
            )}
          </div>
          <div>
            <label>DNI</label>
            {isEditing ? (
              <input type="text" name="dni" defaultValue={dni} onChange={handleChange} />
            ) : (
              <p>{dni}</p>
            )}
          </div>

          <div>
            <label>Correo electrónico</label>
            {isEditing ? (
              <input type="text" name="dni" defaultValue={correoElectronico} onChange={handleChange} />
            ) : (
              <p>{correoElectronico}</p>
            )}
          </div>

          <div>
            <label>Ciudad</label>
            {isEditing ? (
              <input type="text" name="dni" defaultValue={ciudad} onChange={handleChange} />
            ) : (
              <p>{ciudad}</p>
            )}
          </div>

          <div>
            <label>Dirección</label>
            {isEditing ? (
              <input type="text" name="dni" defaultValue={direccion} onChange={handleChange} />
            ) : (
              <p>{direccion}</p>
            )}
          </div>

          <div>
            <label>Código Postal</label>
            {isEditing ? (
              <input type="text" name="dni" defaultValue={CP} onChange={handleChange} />
            ) : (
              <p>{CP}</p>
            )}
          </div>

          <div>
            <label>Teléfono</label>
            {isEditing ? (
              <input type="text" name="dni" defaultValue={telefono} onChange={handleChange} />
            ) : (
              <p>{telefono}</p>
            )}
          </div>

          <div>

          <div>
            <label>Deporte</label>
            {isEditing ? (
              <select name="membresia" defaultValue={deporte} onChange={handleChange}>
                <option value="Fútbol">Fútbol</option>
                <option value="Tenis">Tenis</option>
                <option value="Pádel">Pádel</option>
                <option value="Voley">Voley</option>
              </select>
            ) : (
              <p>{deporte}</p>
            )}
          </div>
          
          <div>
            <label>Membresía</label>
            {isEditing ? (
              <select name="membresia" defaultValue={tipoMembresia} onChange={handleChange}>
                <option value="Standard">Standard</option>
                <option value="Premium">Premium</option>
              </select>
            ) : (
              <p>{tipoMembresia}</p>
            )}
          </div>

          <div>
            <label>Tipo de Cuota</label>
            {isEditing ? (
              <select name="cancelacionCuotas" defaultValue={tipoCuota} onChange={handleChange}>
                <option value="anual">Anual</option>
                <option value="mensual">Mensual</option>
                <option value="cuatrimestral">Cuatrimestral</option>
                <option value="semestral">Semestral</option>
              </select>
            ) : (
              <p>{tipoCuota}</p>
            )}
          </div>

          <div></div>

            <div>
            <label>Fecha vencimiento cuota</label>
              <p>{fechaVencimientoCuota}</p>
            </div>

            <div>
            <label>Días de mora</label>
              <p>{diasDesdeVencimiento}</p>
            </div>
         

        </div>

        <div>
          {isEditing ? (
            <button onClick={handleSaveClick}>Guardar</button>
          ) : (
            <button onClick={handleEditClick}>✏️</button>
          )}
          
        </div>
      
    </div>
    </div>

    </Modal>
  );
};

export default UserDetail;





