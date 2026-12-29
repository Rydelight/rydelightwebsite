import type { Metadata } from 'next'
import LegalPage from '@/components/legal-page'

const pageTitle = 'Privacy Policy | Rydelight'
const pageDescription =
  'How Rydelight handles information for rydelight.com and Rydelight Dispatch, including bookings, text messages, and driver calendar connections.'

export const metadata: Metadata = {
  metadataBase: new URL('https://rydelight.com'),
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: '/privacy/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    url: 'https://rydelight.com/privacy/',
    title: pageTitle,
    description: pageDescription,
    siteName: 'Rydelight',
  },
}

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" effectiveDate="October 30, 2026" currentHref="/privacy/">
      <h2>Who operates this service</h2>
      <p>
        This policy covers rydelight.com and Rydelight Dispatch, the booking and dispatch system operated by
        Rydelight, a private chauffeur service based in McKinney, Texas. Questions about this policy or your
        information: email <a href="mailto:booking@rydelight.com">booking@rydelight.com</a>.
      </p>

      <h2>Information we handle</h2>
      <p>To run the service, the system stores the booking and trip information customers provide when they ride with us:</p>
      <ul>
        <li>Names and contact details (phone number and email address)</li>
        <li>Pickup and dropoff addresses, dates, and times</li>
        <li>Flight numbers and trip notes you share with us</li>
        <li>Trip and payment records for completed rides</li>
      </ul>
      <p>Separately, and only for drivers who choose to connect it, the system handles Google Calendar data as described below.</p>

      <h2>This website</h2>
      <p>
        rydelight.com uses Google Analytics to understand how visitors find and use the site. Google Analytics
        collects information such as the pages you view, the device and browser you use, and an approximate
        location derived from your IP address, using cookies and similar technologies. This information is used
        only to improve the website.
      </p>
      <p>
        The site also offers Ryder, an optional AI chat assistant. Messages you type into the chat are sent to
        Google&apos;s Gemini API to generate a reply. The chat is informational only and cannot take a booking,
        check availability, or process a payment. Please do not include personal, booking, or payment details in
        the chat.
      </p>

      <h2>Google Calendar (drivers who connect)</h2>
      <p>
        Connecting a Google Calendar is optional and up to each driver. A driver who connects grants the app
        access to that account&apos;s calendar free/busy times and calendar events. The app uses free/busy times
        only to check that driver&apos;s availability, and it writes calendar events only for trips assigned to
        that driver.
      </p>
      <p>
        The app&apos;s use of information received from Google APIs adheres to the{' '}
        <a
          href="https://developers.google.com/terms/api-services-user-data-policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements.
      </p>
      <p>Calendar data is never sold, never used for advertising, and never shared with other drivers or with customers.</p>
      <p>
        The access token for a connected account is stored on our server only. A driver can disconnect at any time
        in Settings; disconnecting revokes the app&apos;s access and deletes the stored token.
      </p>

      <h2>Text messages</h2>
      <p>
        When you book a ride and agree to texts, Rydelight sends text messages to the mobile number you provided
        about your rides. These include booking confirmations, pickup reminders, driver updates, changes to your
        pickup, and sign-in codes. Message frequency varies with your bookings, and message and data rates may
        apply. Reply STOP at any time to stop messages, or HELP for help. We use your number only to run your
        rides and your account. We never sell your phone number, and we never share it or your consent for
        marketing by anyone else.
      </p>

      <h2>How information is used</h2>
      <p>
        We do not sell personal information, period. Information described in this policy is used only to run the
        website and the dispatch service: taking bookings, assigning drivers, running trips, and keeping trip and
        payment records.
      </p>
    </LegalPage>
  )
}
