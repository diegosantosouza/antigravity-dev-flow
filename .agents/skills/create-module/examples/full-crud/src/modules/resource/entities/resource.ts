import { BaseModel } from '@/shared/models/base-model';

export interface Resource extends BaseModel {
  name: string;
  category: string;
  isActive: boolean;
}
