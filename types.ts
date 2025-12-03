export interface BookingData {
  name: string;
  phone: string;
  date: string;
  time: string;
  route: string;
  passengers: number;
  notes?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum RouteOption {
  NAMKHANA_TO_BAKKHALI = 'Namkhana Station to Bakkhali',
  NAMKHANA_TO_MOUSUNI = 'Namkhana Station to Mousuni Island',
  SIGHTSEEING = 'Full Day Sightseeing'
}