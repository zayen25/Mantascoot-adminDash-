/* tslint:disable */
/* eslint-disable */
import { ZoneNodeDto } from '../models/zone-node-dto';
export interface ZoneDto {
  creationDate?: string;
  description?: string;
  ezoneType?: 'RED_ZONE' | 'YELLOW_ZONE' | 'GREEN_ZONE' | 'GREY_ZONE';
  zoneId?: number;
  zoneNodes?: Array<ZoneNodeDto>;
}
