import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { paymentService } from "@/lib/paymentService";
import { PaymentInfo } from "@/types/payment";
import { toast } from "sonner";

interface PaymentContextType {
  paymentInfos: PaymentInfo[];
  isLoading: boolean;
  fetchPaymentInfos: () => Promise<void>;
  updatePaymentInfos: (paymentInfos: PaymentInfo[]) => Promise<void>;
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined);

export const PaymentProvider = ({ children }: { children: ReactNode }) => {
  const [paymentInfos, setPaymentInfos] = useState<PaymentInfo[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const fetchPaymentInfos = async () => {
    try {
      setIsLoading(true);
      const fetchedPaymentInfos = await paymentService.getPaymentInfos();
      setPaymentInfos(fetchedPaymentInfos);
    } catch (error: unknown) {
      const errorMessage = 
        error instanceof Error 
          ? error.message 
          : typeof error === 'object' && error !== null && 'response' in error
            ? (error.response as { data?: { message?: string } })?.data?.message
            : "Erro ao buscar informações de pagamento";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const updatePaymentInfos = async (paymentInfoList: PaymentInfo[]) => {
    try {
      setIsLoading(true);
      
      const payload = {
        paymentInfos: paymentInfoList.map(info => ({
          paymentType: info.paymentType,
          paymentKey: info.paymentKey || ""
        }))
      };
      
      await paymentService.updatePaymentInfos(payload);
      await fetchPaymentInfos();
      toast.success("Informações de pagamento atualizadas com sucesso!");
    } catch (error: unknown) {
      const errorMessage = 
        error instanceof Error 
          ? error.message 
          : typeof error === 'object' && error !== null && 'response' in error
            ? (error.response as { data?: { message?: string } })?.data?.message
            : "Erro ao atualizar informações de pagamento";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPaymentInfos();
  }, []);

  return (
    <PaymentContext.Provider
      value={{
        paymentInfos,
        isLoading,
        fetchPaymentInfos,
        updatePaymentInfos
      }}
    >
      {children}
    </PaymentContext.Provider>
  );
};

export const usePaymentContext = () => {
  const context = useContext(PaymentContext);
  if (!context) {
    throw new Error("usePaymentContext deve ser usado dentro de um PaymentProvider");
  }
  return context;
};