import { useContext, useEffect, useState, useCallback } from "react";
import { LoginContext } from "../contexts/login-context";
import { formatComplexData } from "../lib/helpers";
import { complexesAPI, workoutSessionsAPI } from "../lib/api";

const useGetComplexes = () => {
  const [complexes, setComplexes] = useState([]);
  const [rawComplexes, setRawComplexes] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const { isLogged } = useContext(LoginContext);

  const fetchComplexes = useCallback(async () => {
    if (!isLogged) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      const { data } = await complexesAPI.getAll({ limit: 100 });
      const complexesData = data.data || [];
      
      // Obtener las actividades (workout sessions) para cada complejo
      const complexesWithActivities = await Promise.all(
        complexesData.map(async (complex) => {
          try {
            const { data: sessionsData } = await workoutSessionsAPI.getByComplex(complex.id);
            return {
              ...complex,
              activities: sessionsData || []
            };
          } catch {
            return { ...complex, activities: [] };
          }
        })
      );

      setRawComplexes(complexesWithActivities);
      const formatedContent = formatComplexData(complexesWithActivities);
      setComplexes(formatedContent);
    } catch (err) {
      console.error("Error fetching complexes:", err);
      setError(err);
      setComplexes([]);
      setRawComplexes([]);
    } finally {
      setIsLoading(false);
    }
  }, [isLogged]);

  useEffect(() => {
    fetchComplexes();
  }, [fetchComplexes, refresh]);

  const handleRefresh = useCallback(() => {
    setRefresh((prev) => !prev);
  }, []);

  return { complexes, error, handleRefresh, rawComplexes, isLoading, refetch: fetchComplexes };
}

export default useGetComplexes;