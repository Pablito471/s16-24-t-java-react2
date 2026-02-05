import { useContext, useEffect, useState, useCallback } from "react";
import { LoginContext } from "../contexts/login-context";
import { formatCustomerData } from "../lib/helpers";
import { customersAPI } from "../lib/api";

const useGetCustomers = (refresh) => {
  const [customers, setCustomers] = useState([]);
  const [rawCustomers, setRawCustomers] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { isLogged } = useContext(LoginContext);

  const fetchCustomers = useCallback(async () => {
    if (!isLogged) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const { data } = await customersAPI.getAll({ limit: 100 });
      const customersData = data.data || [];
      setRawCustomers(customersData);
      const formatedCustomers = formatCustomerData(customersData);
      setCustomers(formatedCustomers);
    } catch (err) {
      console.error("Error fetching customers:", err);
      setError(err);
      setCustomers([]);
      setRawCustomers([]);
    } finally {
      setIsLoading(false);
    }
  }, [isLogged]);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers, refresh]);

  return { customers, error, rawCustomers, isLoading, refetch: fetchCustomers };
}

export default useGetCustomers;