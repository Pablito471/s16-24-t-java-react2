import { useEffect, useState } from "react"
import * as XLSX from "xlsx"
import Icon from "../accesories/icon"
import { PATHS } from "../../lib/const"

function ReportButton({data, pathname}) {
  const [newData, setNewData] = useState([])

  useEffect(() => {
    if(data) {
      setNewData(data)
    }
  }, [data])

  const handleClick = () => {
    const dataToTransform = newData.map((data) => {
      if(pathname === PATHS.HEADQUARTERS) {
        const { title, ...rest} = data
        return {
          ...rest,
          name: title
        }
      } else if (pathname === PATHS.HOME) {
        const personalInfo = data.personalInfo || {};
        const address = personalInfo.address || {};
        const membership = data.memberships?.[0] || {};
        return {
         fullname: `${personalInfo.firstName || ''} ${personalInfo.lastName || ''}`.trim(), 
         email: personalInfo.email || '',
         phoneNumber: personalInfo.phoneNumber || '',
         address: [address.city, address.postalCode, address.street].filter(Boolean).join(', '),
         dni: personalInfo.dni || '',
         birthDate: personalInfo.birthDate || '',
         membershipType: membership.membershipType || '',
         endDate: membership.endDate || '',
         status: data.status ? "activo" : "inactivo",
         activity: data.sports || '',
        }
      } else {
        const personalInfo = data.personalInfo || {};
        const address = personalInfo.address || {};
        return {
          staff: data.staffType || '',
          salary: data.salary || '',
          status: data.status ? "activo" : "inactivo",
          fullName: `${personalInfo.firstName || ''} ${personalInfo.lastName || ''}`.trim(),
          email: personalInfo.email || '',
          phoneNumber: personalInfo.phoneNumber || '',
          address: [address.city, address.postalCode, address.street].filter(Boolean).join(', '),
          dni: personalInfo.dni || '',
          birthDate: personalInfo.birthDate || '',
          startDate: personalInfo.startDate || ''
        }
      }
    })
    console.log(dataToTransform);
    jsonToExcel(dataToTransform)
  }

  const jsonToExcel = (data) => {
    if (!data || data.length === 0) {
      console.error("No hay datos disponibles para generar el reporte.");
      return;
    }

    try {
      const worksheet = XLSX.utils.json_to_sheet(data);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Reporte");
      XLSX.writeFile(workbook, "Reporte.xlsx");

      const wbout = XLSX.write(workbook, { type: "array", bookType: "xlsx" });
      const blob = new Blob([wbout], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      const url = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = 'Reporte.xlsx';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error generating Excel file:", error);
    }
  }

  return (
    <button onClick={handleClick} className="btn btn-glass">
      <Icon iconName="downloadFile"/> Generar reporte
    </button>
  )
}

export default ReportButton

