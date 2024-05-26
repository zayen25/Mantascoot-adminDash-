/* tslint:disable */
/* eslint-disable */
import { RideDto } from '../models/ride-dto';
export interface ScooterDto {
  chargeLevel?: number;
  creationDate?: string;
  distance?: number;
  escooterStatus?: 'AVAILABLE' | 'LOW_BATTERY' | 'RESERVED' | 'IN_USE';
  inZone?: 'IN_RED_ZONE' | 'IN_GREEN_ZONE' | 'IN_YELLOW_ZONE' | 'IN_GREY_ZONE';
  isLocked?: boolean;
  latitude?: number;
  longitude?: number;
  maxSpeed?: number;
  pricePerMinute?: number;
  qrCode?: string;
  rides?: Array<RideDto>;
  scooterId?: number;
  speed?: number;
}
