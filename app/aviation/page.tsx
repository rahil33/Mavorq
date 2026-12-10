import type { Metadata } from 'next';
import AirPage from '@/components/AirPage';

export const metadata: Metadata = {
  title: 'Aviation Services | MavorQ',
  description:
    'Aircraft appearance management for business aviation: cabin detailing, paint restoration, aerospace ceramic coatings, ramp support at VOMM Chennai, helicopters and training aircraft across India.',
};

export default function Page() {
  return <AirPage />;
}
