import type { Metadata } from 'next';
import { SERVICE_CONDITIONS_HEADER } from '@/data/service-conditions.data';
import { ServiceConditionsPage } from '@/modules/service-conditions';

export const metadata: Metadata = {
  title: 'Service Conditions',
  description: SERVICE_CONDITIONS_HEADER.description,
};

export default function ServiceConditionsRoute() {
  return <ServiceConditionsPage />;
}
