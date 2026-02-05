export const getHourIndex = (time) => {
  if (!time || typeof time !== 'string') return 0;
  const [hour] = time.split(":").map(Number);
  return isNaN(hour) ? 0 : hour;
};

export const capitalize = (str) => {
  if (!str || typeof str !== 'string') return "";
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};


export const formatEmployeeData = (data) => {
  if (!data || !Array.isArray(data)) return [];
  
  const formatedEmployees = data.map(employee => {
    const personalInfo = employee.personalInfo || {};
    const address = personalInfo.address || {};
    
    // Orden: full_name, id, status, email, phone_number, role, address
    return {
      fullname: `${personalInfo.firstName || ''} ${personalInfo.lastName || ''}`.trim(),
      dni: personalInfo.dni || '',
      status: employee.status ? 'active' : 'inactive',
      email: personalInfo.email || '',
      phoneNumber: personalInfo.phoneNumber || '',
      role: employee.staffType || '',
      address: [address.city, address.postalCode, address.street].filter(Boolean).join(', ')
    }
  })

  return formatedEmployees
}

export const formatComplexData = (data) => {
  if (!data || !Array.isArray(data)) return [];
  
  const formatedComplexes = data.map(complex => {
    const address = complex.address || {};
    
    // Orden: title, cuit, aperture_date, phone_number, address
    return {
      title: complex.title || '',
      cuit: complex.cuit || '',
      apertureDate: complex.apertureDate || '',
      phoneNumber: complex.phoneNumber || '',
      address: [address.city, address.postalCode, address.street].filter(Boolean).join(', ')
    }
  })
  return formatedComplexes
}

export const formatCustomerData = (data) => {
  if (!data || !Array.isArray(data)) return [];
  
  const formatedCustomers = data.map(customer => {
    const personalInfo = customer.personalInfo || {};
    const memberships = customer.memberships || [];
    const latestMembership = memberships[0] || {};
    
    // Orden: full_name, birth_date, id, sport, email, subscription, due_date, days_from_due, phone_number
    return {
      fullName: `${personalInfo.firstName || ''} ${personalInfo.lastName || ''}`.trim(),
      birthDate: personalInfo.birthDate || '',
      dni: personalInfo.dni || '',
      activity: customer.sports || '',
      email: personalInfo.email || '',
      membershipType: latestMembership.membershipType || 'BASIC',
      endDate: latestMembership.endDate || '',
      dueDate: latestMembership.endDate ? calculateDaysDelayed(latestMembership.endDate) : 0,
      phoneNumber: personalInfo.phoneNumber || '',
      status: customer.status ? 'active' : 'inactive',
    }
  })
  return formatedCustomers
}

export const addDaysToDate = (dateStr, daysToAdd) => {
  // Convertir la cadena de fecha a un objeto Date
  const date = new Date(dateStr);

  // Añadir los días
  date.setDate(date.getDate() + daysToAdd);

  // Convertir la nueva fecha de vuelta a una cadena en formato "YYYY-MM-DD"
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Meses están indexados en 0
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export const calculateDaysDelayed = (dueDateStr) => {
  // Convertir la cadena de fecha a un objeto Date
  const dueDate = new Date(dueDateStr);
  // Obtener la fecha actual
  const currentDate = new Date();
  // Calcular la diferencia en milisegundos
  const diffInMs = currentDate - dueDate;
  // Convertir la diferencia de milisegundos a días
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
  // Si la diferencia es negativa, no hay retraso
  return diffInDays > 0 ? diffInDays : 0;
}