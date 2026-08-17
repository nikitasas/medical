import type { Metadata } from 'next';
import DoctorsPage from './page';

export const metadata: Metadata = {
  title: 'Our Doctors | Nikita Usov Medical Clinic',
  description:
    'Meet our internationally trained specialists across cardiology, neurology, orthopedics, dermatology, pediatrics, and more.',
};

export default function Page() {
  return <DoctorsPage />;
}
