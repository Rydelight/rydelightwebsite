import type { Metadata } from 'next'
import LegalPage from '@/components/legal-page'

const pageTitle = 'Cancellation Policy | Rydelight'
const pageDescription = 'Rydelight cancellation terms and refund schedule by client standing.'

export const metadata: Metadata = {
  metadataBase: new URL('https://rydelight.com'),
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: '/cancellation/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    url: 'https://rydelight.com/cancellation/',
    title: pageTitle,
    description: pageDescription,
    siteName: 'Rydelight',
  },
}

export default function CancellationPolicyPage() {
  return (
    <LegalPage title="Cancellation Policy" effectiveDate="October 30, 2026" currentHref="/cancellation/">
      <h2>Cancellation terms by client standing</h2>
      <p>
        Your cancellation terms are based on how many rides you have completed with Rydelight in the last 12
        months. A booking keeps the tier it was booked under, even if your standing changes before the ride.
      </p>

      <h2>New clients (first 3 rides in the last 12 months)</h2>
      <ul>
        <li>More than 2 days before pickup: full refund</li>
        <li>Up to 1 day before pickup: 50% refund</li>
        <li>Up to 12 hours before pickup: 25% refund</li>
        <li>Inside 12 hours of pickup: no refund</li>
      </ul>

      <h2>Returning clients (4 to 7 rides in the last 12 months)</h2>
      <ul>
        <li>More than 2 days before pickup: full refund</li>
        <li>Up to 18 hours before pickup: 50% refund</li>
        <li>Up to 12 hours before pickup: 25% refund</li>
        <li>Inside 12 hours of pickup: no refund</li>
      </ul>

      <h2>Regular clients (8 or more rides in the last 12 months)</h2>
      <ul>
        <li>Up to 6 hours before pickup: full refund</li>
        <li>Inside 6 hours of pickup: no refund</li>
      </ul>

      <p>
        If your ride was prepaid, your refund follows the schedule for your tier above. If your ride was set to be
        charged after the trip, the same percentages apply as a cancellation fee on the booked fare.
      </p>

      <h2>How to cancel</h2>
      <p>
        Email <a href="mailto:booking@rydelight.com">booking@rydelight.com</a> with your confirmation code, and we
        will take care of it.
      </p>
    </LegalPage>
  )
}
