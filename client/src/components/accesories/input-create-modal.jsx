function InputCreateModal({value, htmlFor, type, handleChange, label, editable = false}) {
  return (
    <div className="form-group-premium">
      <label htmlFor={htmlFor} className="form-label-premium">{label}</label>
      <input 
        disabled={editable} 
        onChange={handleChange} 
        type={type} 
        name={htmlFor} 
        defaultValue={value}
        className="form-control form-control-premium"
      />
    </div>
  )
}

export default InputCreateModal