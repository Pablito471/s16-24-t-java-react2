import { useEffect, useState } from "react"
import { PATHS } from "../../lib/const"

function TableRow({ setID, pathname, handleEditModal, data }) {
  const [info, setInfo] = useState(data)
  const handleClick = () => {
    const ID = pathname === PATHS.HEADQUARTERS ? data.cuit : data.dni
    setID(ID)
    handleEditModal()
  }

  useEffect(() => {
    if (pathname === PATHS.HOME) {
      const { status, ...rest } = data
      setInfo(rest)
    } else {
      setInfo(data)
    }
  }, [pathname, data])

  const handleStatus = () => {
    if (pathname === PATHS.HEADQUARTERS) {
      return true
    }
    return data.status === "active" ? true : false
  }

  return (
    <tr 
      onClick={handleClick} 
      style={{ cursor: 'pointer' }}
    >
      {Object.keys(info).map((key) => (
        <td key={key}>
          {info[key]}
        </td>
      ))}
    </tr>
  )
}

export default TableRow
