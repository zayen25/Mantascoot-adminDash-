/* tslint:disable */
/* eslint-disable */
export interface VerificationDto {
  creationDate?: string;
  documentImageUrl?: string;
  documentType?: 'CIN' | 'PASSPORT' | 'DRIVING_LICENSE';
  informationId?: number;
  rejectionMessage?: string;
  status?: 'PENDING' | 'APPROVED' | 'REJECTED';
  verificationId?: number;
}
