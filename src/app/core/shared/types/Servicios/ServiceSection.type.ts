import { Service } from '..';

export type ServiceSection = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  services: Service[];
  color: string;
};
