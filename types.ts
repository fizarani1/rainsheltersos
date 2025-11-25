export enum ViewState {
  HOME = 'HOME',
  SOS = 'SOS',
  MAP = 'MAP',
  SHELTERS = 'SHELTERS',
  REGISTER = 'REGISTER'
}

export interface Location {
  lat: number;
  lng: number;
}

export interface Shelter {
  id: string;
  name: string;
  type: 'NGO' | 'Cafe' | 'Community Center' | 'Government';
  distance: string;
  status: 'Open' | 'Full';
  address: string;
  phone?: string;
  lat: number;
  lng: number;
}

export type SOSStage = 'IDLE' | 'SENDING' | 'SENT' | 'RECEIVED' | 'DISPATCHED';

export interface SOSStatus {
  active: boolean;
  stage: SOSStage;
  message?: string;
  eta?: string;
  timestamp?: number;
  location?: Location;
}

export interface UserProfile {
  isRescuer: boolean;
  name?: string;
  contact?: string;
}