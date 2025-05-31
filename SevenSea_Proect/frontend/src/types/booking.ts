export interface BookingSummary {
  id: string;
  type: 'flight' | 'hotel' | 'tour' | 'car' | 'bike' | 'adventure'; 
  title: string;
  image: string;
  details: {
    date?: string;
    location?: string;
    passengers?: number;
    rooms?: number;
    nights?: number;
    guests?: number;
    type?: string;
    transmission?: string;
    fuelType?: string;
    withDriver?: string;
    selfDrive?: string;
    engineCC?: number;
    features?: string[];
    tourType?: string;
    adventureType?: string;
    difficulty?: string;
    duration?: string;
    groupSize?: string;
    [key: string]: any;
  };
  pricing: {
    basePrice: number;
    taxes: number;
    fees: number;
    discount: number;
    advisorFee?: number;
    advisorName?: string;
    total: number;
    currency: string;
  };
} 