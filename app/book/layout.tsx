import type { Metadata } from 'next';
import BookPage from './page';

export const metadata: Metadata = {
  title: 'Book an Appointment | Nikita Usov Medical Clinic',
  description:
    'Schedule a consultation with one of our specialists in minutes. Choose your doctor, date, and time online.',
};

export default function Page() {
  return <BookPage />;
}
