import Icon from "../accesories/icon"

function NewMemberButton({handleNewMember}) {
  return (
    <button 
      onClick={handleNewMember} 
    >
      <Icon iconName="addUser"/> Nuevo usuario
    </button>
  )
}

export default NewMemberButton