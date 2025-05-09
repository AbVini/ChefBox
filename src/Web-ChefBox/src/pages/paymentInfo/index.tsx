import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePaymentContext } from "@/context/PaymentContext";
import { PaymentInfo as PaymentInfoType, PaymentType } from "@/types/payment";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export default function PaymentInfo() {
  const { paymentInfos, isLoading, updatePaymentInfos } = usePaymentContext();
  
  const [formaPagamento, setFormaPagamento] = useState({
    [PaymentType.CASH]: false,
    [PaymentType.PIX]: false,
    [PaymentType.DEBIT]: false,
    [PaymentType.CREDIT]: false
  });
  
  const [chavePix, setChavePix] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  
  useEffect(() => {
    if (paymentInfos.length > 0) {
      const initialState = {
        [PaymentType.CASH]: false,
        [PaymentType.PIX]: false,
        [PaymentType.DEBIT]: false,
        [PaymentType.CREDIT]: false
      };
      
      paymentInfos.forEach(info => {
        initialState[info.paymentType] = true;
        
        if (info.paymentType === PaymentType.PIX) {
          setChavePix(info.paymentKey);
        }
      });
      
      setFormaPagamento(initialState);
    }
  }, [paymentInfos]);

  const handleFormaPagamentoChange = (paymentType: PaymentType) => {
    setFormaPagamento(prev => ({
      ...prev,
      [paymentType]: !prev[paymentType]
    }));
  };

  const handleSalvar = async () => {
    try {
      setIsSaving(true);
      const paymentInfosList: PaymentInfoType[] = Object.entries(formaPagamento)
        .filter(([, enabled]) => enabled)
        .map(([type]) => {
          const paymentType = type as PaymentType;
          return {
            paymentType,
            paymentKey: paymentType === PaymentType.PIX ? chavePix : ''
          };
        });
      
      if (paymentInfosList.length === 0) {
        toast.error("Selecione pelo menos um método de pagamento");
        return;
      }

      // Se PIX está selecionado e não tem chave, exibe uma mensagem de obrigatoriedade
      const pixSelected = paymentInfosList.some(info => info.paymentType === PaymentType.PIX);
      if (pixSelected && !chavePix.trim()) {
        toast.error("Informe uma chave PIX válida");
        return;
      }
      
      await updatePaymentInfos(paymentInfosList);
    } finally {
      setIsSaving(false);
    }
  };

  const paymentTypeCard = (
    tipo: PaymentType,
    label: string,
    icone: string,
    checked: boolean,
    onClick: () => void,
    children: React.ReactNode
  ) => {
    return (
      <Card 
        className="bg-white shadow-sm cursor-pointer" 
        style={{ width: "100%", height: "180px" }}
        onClick={() => onClick()}
      >
        <CardContent className="p-0">
          <div className="flex justify-between items-center py-3 px-4">
            <div className="flex items-center gap-2">
              <img
                src={new URL(`../../assets/pagamentos-${icone}.png`, import.meta.url).href}
                alt={label}
                className="w-10 h-10 object-contain"
              />
              <span className="font-medium text-[var(--color-font-color-tertiary)] text-lg">{label}</span>
            </div>
            <div 
              className={`w-6 h-6 flex items-center justify-center border rounded ${
                checked ? "bg-black border-black" : "border-gray-300"
              }`}
            >
              {checked && <span className="text-white text-md">✓</span>}
            </div>
          </div>
          {children}
        </CardContent>
      </Card>
    );
  };

  //loading component
  if (isLoading && !isSaving) {
    return (
      <div className="bg-white p-4 rounded-lg shadow-md m-12 border border-[var(--color-border-gray)] flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
      </div>
    );
  }

  return (
    <div className="m-12">
      <div className="h-full bg-white p-4 rounded-lg shadow-md border border-[var(--color-border-gray)]">
        <h1 className="text-2xl font-bold mb-8 pl-8 pt-3">Formas de Pagamento</h1>
        
        <div className="grid grid-cols-2 gap-4 max-w-3xl pl-8">
          <div>
            {paymentTypeCard(
              PaymentType.CASH,
              "DINHEIRO",
              "dinheiro",
              formaPagamento[PaymentType.CASH],
              () => handleFormaPagamentoChange(PaymentType.CASH),
              <div className="py-4 px-4 text-[var(--color-font-color-tertiary)] text-sm">
                <p className="mt-6">Pagamento na entrega</p>
              </div>
            )}
          </div>
          
          <div>
            {paymentTypeCard(
              PaymentType.PIX,
              "PIX",
              "pix",
              formaPagamento[PaymentType.PIX],
              () => handleFormaPagamentoChange(PaymentType.PIX),
              <div className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
                <div className="flex flex-col gap-1 mt-2">
                  <Label htmlFor="chavePix" className="text-sm text-[var(--color-font-color-tertiary)]">
                    Chave
                  </Label>
                  <Input
                    id="chavePix"
                    value={chavePix.trim()}
                    onChange={(e) => setChavePix(e.target.value)}
                    className="bg-[#f5f5f5] border-[#e5e5e5] text-[var(--color-font-color-tertiary)] h-9"
                    disabled={!formaPagamento[PaymentType.PIX]}
                  />
                </div>
              </div>
            )}
          </div>

          <div>
            {paymentTypeCard(
              PaymentType.DEBIT,
              "DÉBITO",
              "cartao",
              formaPagamento[PaymentType.DEBIT],
              () => handleFormaPagamentoChange(PaymentType.DEBIT),
              <div className="py-4 px-4 text-[var(--color-font-color-tertiary)] text-sm">
                <p className="mt-6">Pagamento na entrega</p>
              </div>
            )}
          </div>

          <div>
            {paymentTypeCard(
              PaymentType.CREDIT,
              "CRÉDITO",
              "cartao",
              formaPagamento[PaymentType.CREDIT],
              () => handleFormaPagamentoChange(PaymentType.CREDIT),
              <div className="py-4 px-4 text-[var(--color-font-color-tertiary)] text-sm">
                <p className="mt-6">Pagamento na entrega</p>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="mt-8 flex justify-end">
          <Button
            onClick={handleSalvar}
            className="bg-[#D73035] hover:bg-[#B71C1C] text-white h-12 px-8 text-base"
            disabled={isSaving}
          >
            {isSaving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            Salvar
          </Button>
        </div>
    </div>
  );
}