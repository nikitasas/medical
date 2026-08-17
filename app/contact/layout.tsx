import type { Metadata } from 'next';
import ContactPage from './page';

export const metadata: Metadata = {
  title: 'Contact Us | Nikita Usov Medical Clinic',
  description:
    'Get in touch with Nikita Usov Medical Clinic in Zurich. Phone, email, address, working hours, and emergency contact.',
};

export default function Page() {
  return <ContactPage />;
}
