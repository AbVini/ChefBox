export enum PaymentType {
  CASH = "CASH",
  PIX = "PIX",      
  CREDIT = "CREDIT",
  DEBIT = "DEBIT"
}

export interface PaymentInfo {
  paymentType: PaymentType;
  paymentKey: string;
}