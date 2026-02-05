import { useContext, useEffect, useState, useCallback } from "react";
import { LoginContext } from "../contexts/login-context";
import { formatEmployeeData } from "../lib/helpers";
import { employeesAPI } from "../lib/api";

const useGetEmployees = (refresh) => {
  const [employees, setEmployees] = useState([]);
  const [rawEmployees, setRawEmployees] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { isLogged } = useContext(LoginContext);

  const fetchEmployees = useCallback(async () => {
    if (!isLogged) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const { data } = await employeesAPI.getAll({ limit: 100 });
      const employeesData = data.data || [];
      setRawEmployees(employeesData);
      const formatedContent = formatEmployeeData(employeesData);
      setEmployees(formatedContent);
    } catch (err) {
      console.error("Error fetching employees:", err);
      setError(err);
      setEmployees([]);
      setRawEmployees([]);
    } finally {
      setIsLoading(false);
    }
  }, [isLogged]);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees, refresh]);

  return { employees, error, rawEmployees, isLoading, refetch: fetchEmployees };
}

export default useGetEmployees;