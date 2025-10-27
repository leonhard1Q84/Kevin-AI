
export enum CheckInStatus {
  NOT_SUBMITTED = 'NOT_SUBMITTED',
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export interface DocumentData {
  file: File;
  preview: string;
}

export interface Driver {
  firstName: string;
  lastName: string;
  documents: {
    [key: string]: DocumentData | undefined;
  };
}

export interface Order {
  confirmationNumber: string;
  lastName: string;
  pickupDetails: {
    location: string;
    dateTime: string;
  };
  dropoffDetails: {
    location: string;
    dateTime: string;
  };
  vehicle: string;
  checkInStatus: CheckInStatus;
  rejectionReason?: string;
  mainDriver: Driver;
  additionalDriver: Driver | null;
}

export type Language = 'en' | 'zh' | 'ja' | 'ko' | 'th';
