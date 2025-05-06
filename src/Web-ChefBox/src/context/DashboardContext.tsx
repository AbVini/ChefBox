import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { dashboardService } from "@/lib/dashboardService";
import { toast } from "sonner";
import { DashboardTotals } from "@/types/dashboardTotals";

interface DashboardContextType {
  totals: DashboardTotals | null;
  loading: boolean;
  error: string | null;
  refreshDashboard: () => Promise<void>;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider = ({ 
  children 
}: { 
  children: ReactNode;
}) => {
  const [totals, setTotals] = useState<DashboardTotals | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const result = await dashboardService.getDashboardTotals();
      
      if (result.success && result.data) {
        setTotals(result.data);
      } else {
        setError(result.message);
        toast.error(result.message || "Não foi possível carregar os dados do dashboard");
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Erro desconhecido";
      setError(errorMessage);
      toast.error(`Erro ao carregar dados do dashboard: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  const refreshDashboard = async () => {
    await fetchDashboardData();
  };

  return (
    <DashboardContext.Provider
      value={{
        totals,
        loading,
        error,
        refreshDashboard
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  
  if (!context) {
    throw new Error("useDashboard deve ser usado dentro de um DashboardProvider");
  }
  
  return context;
};