import type { Metadata } from 'next';
import EquipmentPage from './page';

export const metadata: Metadata = {
  title: 'Medical Equipment | Nikita Usov Medical Clinic',
  description:
    'Explore our advanced diagnostic technology — MRI, CT, digital X-ray, ultrasound, endoscopy, and laboratory systems.',
};

export default function Page() {
  return <EquipmentPage />;
}
