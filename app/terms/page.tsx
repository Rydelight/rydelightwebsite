import type { Metadata } from 'next'
import Link from 'next/link'
import LegalPage from '@/components/legal-page'

const pageTitle = 'Terms & Conditions | Rydelight'
const pageDescription =
  'Terms and conditions for booking and riding with Rydelight, including payment, cancellation, smoking, damage, and text message terms.'

export const metadata: Metadata = {
  metadataBase: new URL('https://rydelight.com'),
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: '/terms/',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    url: 'https://rydelight.com/terms/',
    title: pageTitle,
    description: pageDescription,
    siteName: 'Rydelight',
  },
}

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" effectiveDate="October 30, 2026" currentHref="/terms/">
      <p>
        These Terms and Conditions are between you and Rydelight LLC, McKinney, Texas (&quot;Rydelight&quot;,
        &quot;we&quot;, &quot;us&quot;). By booking a ride with us you agree to these terms. Questions: email{' '}
        <a href="mailto:booking@rydelight.com">booking@rydelight.com</a>.
      </p>

      <h2>Car Seats</h2>
      <p>
        In certain cases and for specific trips we are able to provide car seat pads for passengers who require
        them. This helps prevent damage to the seats which you would be liable for. Please contact us for more
        questions.
      </p>

      <h2>Cleaning</h2>
      <p>
        {"An additional fee will be charged for any cleaning services beyond what is usual and customary. You shall be responsible for replacement costs of any items that cannot be satisfactorily cleaned or repaired. If you feel that there has been a mistake (e.g. there was no mess to clean), then feel free to submit an email with your justification, and we will review the case in detail and reply back with the outcome of the review."}
      </p>

      <h2>Damages</h2>
      <p>
        {"Damaging property is never allowed. Some examples include intentionally spilling food or drink; smoking in a car, or vomiting due to excessive alcohol consumption or otherwise. If you damage property, you're responsible for the cost of cleaning and repair fees, outside of normal wear and tear. If proof of damage or cleaning is provided, you will be responsible for 100% of the amount due."}
      </p>

      <h2>Drugs &amp; Alcohol</h2>
      <p>For the safety and well-being of all passengers, drug and alcohol use is prohibited inside all of our vehicles.</p>
      <p>
        Any passenger found under the influence of drugs or alcohol prior to or during a trip may be denied service
        and may not be eligible for a refund or credit for their trip. Additionally, any passenger found in
        possession of drugs may be subject to legal action.
      </p>
      <p>
        We understand that some passengers may wish to consume alcohol during their trip, and we are happy to
        accommodate this request. However, for the safety of all passengers and our drivers, we strongly discourage
        excessive or inappropriate alcohol consumption.
      </p>
      <p>
        If a passenger becomes excessively intoxicated during their trip and their behavior becomes disruptive or
        poses a risk to themselves or others, our driver may terminate the trip early and the passenger may not be
        eligible for a refund or credit.
      </p>
      <p>
        We take the safety and well-being of our passengers and drivers seriously, and we appreciate your
        cooperation in complying with this policy. Thank you for helping us provide a safe and enjoyable
        transportation experience for all.
      </p>

      <h2>Lost Items</h2>
      <p>
        {"Contact should end when the trip or delivery is complete unless it's to return a lost item. For example, texting, calling, visiting, or trying to visit someone in person after a trip or delivery has been completed is not allowed."}
      </p>

      <h2>Overages &amp; Wait Times</h2>
      <p>
        The customer authorizes us to bill any of these above referenced to the credit card on file and the customer
        agrees to pay all such charges. We will notify you of any such additional charges as soon as practicable. You
        hereby explicitly agree that all communication in relation to amounts owed will be made by electronic means
        or by phone, as provided to us, and/or Payments by you. Such communication may be made by us or by anyone on
        our behalf, including but not limited to a third-party collection agent.
      </p>

      <h2>Payment</h2>
      <p>
        New clients (your first three rides with Rydelight) pay in full when booking. Returning and regular clients
        are charged after the ride. Special-event bookings are paid in full in advance for all clients.
      </p>
      <p>
        If we cannot provide a prepaid ride (for example, a flight change we cannot accommodate), you may choose a
        reschedule or a full refund.
      </p>

      <h2>Passenger Behavior</h2>
      <p>
        We take the comfort and safety of all passengers and our drivers seriously. As such, we have established the
        following guidelines for passenger behavior:
      </p>
      <ul>
        <li>
          <strong>Respect for Others:</strong> Passengers are expected to treat their fellow passengers and our
          drivers with respect and courtesy at all times.
        </li>
        <li>
          <strong>No Harassment:</strong> Harassment of any kind, including but not limited to verbal, physical, or
          sexual harassment, will not be tolerated.
        </li>
        <li>
          <strong>No Violence:</strong> Violence or threats of violence toward our drivers or other passengers will
          not be tolerated.
        </li>
        <li>
          <strong>No Damage to Property:</strong> Passengers are responsible for any damage they cause to our
          vehicles or other property.
        </li>
        <li>
          <strong>No Illegal Activity:</strong> Illegal activity of any kind, including but not limited to drug use
          or possession, is strictly prohibited.
        </li>
      </ul>
      <p>If a passenger violates any of these guidelines, we reserve the right to take appropriate action, which may include:</p>
      <ul>
        <li>
          <strong>Immediate Termination of Trip:</strong> Our driver may terminate the trip early if a
          passenger&apos;s behavior becomes disruptive or poses a risk to themselves or others.
        </li>
        <li>
          <strong>Denial of Service:</strong> Passengers who violate these guidelines may be denied service and may
          not be eligible for a refund or credit for their trip.
        </li>
        <li>
          <strong>Legal Action:</strong> Passengers who engage in illegal activity or cause damage to our property
          may be subject to legal action.
        </li>
      </ul>
      <p>
        {"If a passenger's behavior results in the termination of their trip or denial of service, they may not be eligible for a refund or credit. Additionally, if a passenger causes damage to our property, they will be responsible for the cost of repairs."}
      </p>
      <p>
        We appreciate your cooperation in complying with these guidelines and helping us provide a safe and
        enjoyable transportation experience for all passengers and our drivers.
      </p>

      <h2>Seating Capacity</h2>
      <p>
        Please only seat as many people as are allowed legally per vehicle. We cannot pick up groups that are larger
        than the capacity of the vehicle. In these cases, we will not refund the money and the driver by law cannot
        take the entire group.
      </p>

      <h2>Smoking</h2>
      <p>For the comfort and safety of all passengers, smoking is strictly prohibited inside all of our vehicles.</p>
      <p>
        Any passenger found smoking inside one of our vehicles will be subject to a cleaning fee of $500 to cover
        the cost of cleaning and deodorizing the vehicle. If the smoking results in damage to the vehicle, the
        passenger will be responsible for the cost of repairs as well.
      </p>
      <p>
        In addition to the cleaning fee and/or cost of repairs, any passenger found smoking inside one of our
        vehicles may be asked to leave the vehicle immediately and may not be eligible for a refund or credit for
        their trip.
      </p>
      <p>
        We take the health and safety of our passengers and drivers seriously, and smoking in our vehicles poses a
        risk to both. We appreciate your cooperation in complying with this policy and keeping our vehicles clean
        and smoke-free.
      </p>

      <h2>Trip Updates</h2>
      <p>
        We understand that travel plans can sometimes change unexpectedly. If you need to make updates to your ride
        reservation, please notify us as soon as possible to ensure we can accommodate your request.
      </p>
      <p>
        Updates to your ride reservation may include changes to the pickup/drop-off location, time, and number of
        passengers. Please note that changes to your reservation may affect the pricing of your ride.
      </p>
      <p>
        If you need to make updates to your reservation, please contact us by email at{' '}
        <a href="mailto:booking@rydelight.com">booking@rydelight.com</a>. We will do our best to accommodate your
        request, but please understand that changes made within 24 hours of your scheduled pickup time may not be
        possible and may result in additional charges.
      </p>
      <p>
        If you need to cancel your reservation, please refer to our{' '}
        <Link href="/cancellation/">cancellation policy</Link> for guidance on fees and refunds.
      </p>
      <p>
        We strive to provide our customers with the best possible ride experience and appreciate your cooperation
        in keeping us informed of any changes to your travel plans.
      </p>

      <h2>Text Messages — Your Consent</h2>
      <p>
        {"By booking a ride with Rydelight and agreeing to these Terms, you consent to receive transactional text messages about your rides at the mobile number(s) you provide, including booking confirmations, pickup reminders, driver updates, and changes to your pickup. Texts are sent from Rydelight's number. If you add a passenger with a mobile number, you confirm they agree to receive texts and calls about the ride at that number. For help, reply HELP or email "}
        <a href="mailto:booking@rydelight.com">booking@rydelight.com</a>.
      </p>

      <h2>Opting Out of Text Messages</h2>
      <p>
        {"You may choose to stop receiving text messages from Rydelight at any time. To opt out, simply reply to any text message you receive from us with the word 'STOP' or 'UNSUBSCRIBE.' Once we receive your opt-out request, we will promptly stop sending texts to that number."}
      </p>

      <h2>Message Frequency and Content</h2>
      <p>
        By agreeing to these Terms, you agree to receive updates related to your orders, requests, recent and
        upcoming trips. Message frequency may vary. Message and data rates may apply. You can opt out of receiving
        these messages at any time by following the instructions provided in each message.
      </p>

      <h2>Liability and Disclaimers</h2>
      <p>
        Rydelight is not responsible for any delays, failures in delivery, or any other issues related to the
        transmission or receipt of text messages. Delivery of text messages is subject to effective transmission by
        your mobile carrier and is not guaranteed by Rydelight.
      </p>
      <p>
        {"By using our SMS services, you acknowledge and agree that Rydelight will not be liable for any damages, losses, or injuries arising from or related to the use or failure to receive any text messages, including but not limited to, delays, non-delivery, or technical issues. Your use of our SMS services is at your own risk, and we provide our services on an 'as-is' basis without any warranties of any kind, express or implied."}
      </p>

      <h2>Data Security and Information Handling</h2>
      <p>
        Rydelight is committed to protecting the security of your personal information. We implement
        industry-standard security measures to safeguard your data against unauthorized access, use, or disclosure.
        However, it is also your responsibility to protect the confidentiality of your account information and any
        passwords associated with your use of our services.
      </p>
      <p>
        You agree to notify Rydelight immediately of any unauthorized use of your account or any other security
        breach. Rydelight will not be liable for any loss or damage arising from your failure to protect your
        account or personal information adequately. By using our services, you acknowledge and accept that no data
        transmission over the Internet or mobile networks can be guaranteed to be 100% secure, and therefore, you
        use our services at your own risk.
      </p>
    </LegalPage>
  )
}
