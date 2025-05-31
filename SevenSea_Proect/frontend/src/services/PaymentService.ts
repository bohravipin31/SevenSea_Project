import axios from 'axios';

// Export interfaces so they can be used by importers
export interface PaymentIntent {
  clientSecret: string;
  paymentId: string;
}

export interface PaymentDetails {
  cardNumber?: string;
  cardHolderName?: string;
  expiryDate?: string;
  cvv?: string;
  upiId?: string;
  walletProvider?: string;
  walletPhoneNumber?: string;
  savePaymentMethod?: boolean;
  // Crypto payment fields
  cryptoAddress?: string;
  cryptoCurrency?: string;
  // Additional fields for frontend form
  method?: string;
  amount?: number;
  currency?: string;
  bookingId?: string;
  customerId?: string;
  cardDetails?: any;
  walletType?: string;
}

export interface PaymentResponse {
  paymentId: string;
  status: string;
  receiptUrl: string;
  success?: boolean;
  error?: string;
  transactionId?: string;
  redirectUrl?: string;
}

export interface PaymentStatus {
  id: number;
  status: string;
  amount: number;
  currency: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReceiptData {
  receiptNumber: string;
  transactionId: string;
  date: string;
  customerName: string;
  customerEmail: string;
  amount: number;
  currency: string;
  paymentMethod: string;
  tax: number;
  total: number;
  companyDetails: {
    name: string;
    address: string;
    email: string;
    website: string;
    taxId: string;
    phone: string;
  };
}

export interface CardValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export interface UpiValidationResult {
  isValid: boolean;
  error?: string;
}

export type PaymentMethod = 'card' | 'upi' | 'wallet' | 'paypal' | 'crypto';

export interface CardDetails {
  cardNumber: string;
  cardholderName: string;
  expiryDate: string;
  cvv: string;
}

export interface CryptoDetails {
  cryptoAddress: string;
  cryptoCurrency: string;
}

class PaymentService {
  private apiUrl = 'http://localhost:5000/api';
  
  // Create a payment intent (for secure client-side confirmation)
  async createPaymentIntent(amount: number, currency: string = 'inr', bookingId?: number): Promise<PaymentIntent> {
    try {
      const response = await axios.post(`${this.apiUrl}/payments/create-intent`, {
        amount,
        currency,
        bookingId
      }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      return response.data.data;
    } catch (error) {
      console.error('Error creating payment intent:', error);
      throw error;
    }
  }
  
  // Process payment with provided details
  async processPayment(
    paymentId: string,
    paymentMethod: string,
    paymentDetails: PaymentDetails
  ): Promise<PaymentResponse> {
    try {
      // Remove sensitive data before logging
      const sanitizedDetails = { ...paymentDetails };
      if (sanitizedDetails.cardNumber) sanitizedDetails.cardNumber = `xxxx-xxxx-xxxx-${sanitizedDetails.cardNumber.slice(-4)}`;
      if (sanitizedDetails.cvv) sanitizedDetails.cvv = '***';
      
      console.log('Processing payment with:', { 
        paymentId, 
        paymentMethod, 
        details: sanitizedDetails 
      });
      
      const response = await axios.post(`${this.apiUrl}/payments/process`, {
        paymentId,
        paymentMethod,
        paymentDetails
      }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      return response.data.data;
    } catch (error) {
      console.error('Payment processing failed:', error);
      throw error;
    }
  }
  
  // Get payment status
  async getPaymentStatus(paymentId: string): Promise<PaymentStatus> {
    try {
      const response = await axios.get(`${this.apiUrl}/payments/status/${paymentId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      return response.data.data;
    } catch (error) {
      console.error('Error getting payment status:', error);
      throw error;
    }
  }
  
  // Get payment receipt
  async getReceipt(paymentId: string): Promise<ReceiptData> {
    try {
      const response = await axios.get(`${this.apiUrl}/payments/receipt/${paymentId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      return response.data.data;
    } catch (error) {
      console.error('Error getting receipt:', error);
      throw error;
    }
  }
  
  // Enhanced validation methods that return detailed information
  validateCardDetails(card: CardDetails): CardValidationResult {
    const errors: Record<string, string> = {};
    
    // Card number validation
    if (!card.cardNumber) {
      errors.cardNumber = 'Card number is required';
    } else if (!/^\d{16}$/.test(card.cardNumber.replace(/\s/g, ''))) {
      errors.cardNumber = 'Invalid card number';
    }
    
    // Cardholder name validation
    if (!card.cardholderName) {
      errors.cardholderName = 'Cardholder name is required';
    }
    
    // Expiry date validation
    if (!card.expiryDate) {
      errors.expiryDate = 'Expiry date is required';
    } else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiryDate)) {
      errors.expiryDate = 'Invalid expiry date format (MM/YY)';
    }
    
    // CVV validation
    if (!card.cvv) {
      errors.cvv = 'CVV is required';
    } else if (!/^\d{3,4}$/.test(card.cvv)) {
      errors.cvv = 'Invalid CVV';
    }
    
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }
  
  validateUpiId(upiId: string): UpiValidationResult {
    if (!upiId) {
      return { isValid: false, error: 'UPI ID is required' };
    }
    
    const isValid = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/.test(upiId);
    
    return {
      isValid,
      error: isValid ? undefined : 'Invalid UPI ID format'
    };
  }
  
  // Basic version for backwards compatibility
  validateCardDetailsSimple(cardNumber: string, expiryDate: string, cvv: string): boolean {
    // Basic validation - in a real app, use a library like card-validator
    const cardNumberValid = /^\d{16}$/.test(cardNumber.replace(/\s/g, ''));
    const expiryValid = /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiryDate);
    const cvvValid = /^\d{3,4}$/.test(cvv);
    
    return cardNumberValid && expiryValid && cvvValid;
  }
  
  // Format card number for display (e.g., 4242 4242 4242 4242)
  formatCardNumber(cardNumber: string): string {
    const numbers = cardNumber.replace(/\D/g, '');
    const groups = [];
    
    for (let i = 0; i < numbers.length; i += 4) {
      groups.push(numbers.slice(i, i + 4));
    }
    
    return groups.join(' ');
  }
  
  // Mask card number for security (e.g., **** **** **** 4242)
  maskCardNumber(cardNumber: string): string {
    const numbers = cardNumber.replace(/\D/g, '');
    if (numbers.length < 4) return cardNumber;
    
    return `**** **** **** ${numbers.slice(-4)}`;
  }
  
  // Validate crypto payment details
  validateCryptoDetails(crypto: CryptoDetails): { isValid: boolean, error?: string } {
    if (!crypto.cryptoAddress) {
      return { isValid: false, error: 'Crypto address is required' };
    }
    
    if (!crypto.cryptoCurrency) {
      return { isValid: false, error: 'Cryptocurrency is required' };
    }
    
    // Basic validation - in a real app, you'd use a library to validate addresses for specific cryptocurrencies
    const basicAddressValid = crypto.cryptoAddress.length > 26;
    
    return {
      isValid: basicAddressValid,
      error: basicAddressValid ? undefined : 'Invalid crypto address format'
    };
  }
}

export default new PaymentService(); 