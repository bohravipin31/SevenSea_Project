import React, { useEffect } from 'react';
import { FaPlane, FaHotel, FaCar, FaRoute, FaCalendarAlt, FaMoneyBillWave, FaExclamationTriangle, FaInfoCircle } from 'react-icons/fa';

const CancellationPolicy: React.FC = () => {
  const lastUpdated = "26-04-25";

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const policySections = [
    {
      id: 'general-policy',
      title: 'General Cancellation Policy',
      icon: <FaCalendarAlt />,
      content: (
        <>
          <p className="mb-3">
            At SevenSea, we understand that travel plans can change. Our cancellation policies are designed to be fair and transparent while protecting both our customers and service providers.
          </p>
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
            <p className="text-sm text-yellow-700">
              Important: Cancellation policies and fees vary depending on the type of booking, service provider, and fare conditions. Always review the specific cancellation terms before confirming your booking.
            </p>
          </div>
          <p className="mb-3">
            General guidelines for cancellations:
          </p>
          <ul className="list-disc pl-6 mb-3 space-y-2">
            <li>All cancellations must be made through your SevenSea account or by contacting our customer service</li>
            <li>Refund processing times may vary depending on your payment method and financial institution</li>
            <li>SevenSea service fees are generally non-refundable</li>
            <li>Some bookings may be non-refundable or have strict cancellation penalties</li>
          </ul>
        </>
      )
    },
    {
      id: 'flight-cancellations',
      title: 'Flight Cancellations',
      icon: <FaPlane />,
      content: (
        <>
          <p className="mb-3">
            Flight cancellation policies depend on the airline and fare type selected:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Refundable Tickets</h4>
              <ul className="list-disc pl-6 space-y-1">
                <li>Full refund available minus processing fees</li>
                <li>Cancel up to 24 hours before departure</li>
                <li>Refund processed within 7-14 business days</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Non-Refundable Tickets</h4>
              <ul className="list-disc pl-6 space-y-1">
                <li>No refund available</li>
                <li>May be eligible for airline credit</li>
                <li>Change fees may apply</li>
              </ul>
            </div>
          </div>
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
            <p className="text-sm text-blue-700">
              24-Hour Flexible Booking: For flights to or from the United States, you may cancel within 24 hours of booking for a full refund, regardless of fare type, if the flight is at least 7 days away.
            </p>
          </div>
        </>
      )
    },
    {
      id: 'hotel-cancellations',
      title: 'Hotel Cancellations',
      icon: <FaHotel />,
      content: (
        <>
          <p className="mb-3">
            Hotel cancellation policies vary by property and rate type:
          </p>
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Free Cancellation</h4>
              <ul className="list-disc pl-6 space-y-1">
                <li>Cancel up to the specified deadline (usually 24-72 hours before check-in)</li>
                <li>Full refund of accommodation charges</li>
                <li>No cancellation fees applied</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Non-Refundable Rates</h4>
              <ul className="list-disc pl-6 space-y-1">
                <li>No refund available for cancellation</li>
                <li>Often offered at a discounted price</li>
                <li>May be flexible in case of extraordinary circumstances</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Partial Cancellation</h4>
              <ul className="list-disc pl-6 space-y-1">
                <li>First night charge or percentage of total stay may be charged</li>
                <li>Varies by property and booking conditions</li>
                <li>Clearly indicated during booking process</li>
              </ul>
            </div>
          </div>
        </>
      )
    },
    {
      id: 'tour-cancellations',
      title: 'Tour & Activity Cancellations',
      icon: <FaRoute />,
      content: (
        <>
          <p className="mb-3">
            Tour and activity cancellation policies are set by individual operators and vary based on the type of activity:
          </p>
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Standard Tours</h4>
              <ul className="list-disc pl-6 space-y-1">
                <li>Free cancellation up to 24-48 hours before start time</li>
                <li>Partial refund if cancelled within 24 hours</li>
                <li>No refund for no-shows</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Custom & Private Tours</h4>
              <ul className="list-disc pl-6 space-y-1">
                <li>Stricter cancellation policies may apply</li>
                <li>Deposit may be required and non-refundable</li>
                <li>Full payment often required in advance</li>
              </ul>
            </div>
          </div>
          <div className="bg-green-50 border-l-4 border-green-400 p-4 mt-4">
            <p className="text-sm text-green-700">
              Weather Policy: Many outdoor activities offer free rescheduling or full refunds if cancelled due to severe weather conditions.
            </p>
          </div>
        </>
      )
    },
    {
      id: 'car-rental-cancellations',
      title: 'Car & Bike Rental Cancellations',
      icon: <FaCar />,
      content: (
        <>
          <p className="mb-3">
            Vehicle rental cancellation policies typically follow these guidelines:
          </p>
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Standard Rentals</h4>
              <ul className="list-disc pl-6 space-y-1">
                <li>Free cancellation up to 48 hours before pickup</li>
                <li>One-day charge may apply if cancelled within 48 hours</li>
                <li>No refund for no-shows</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Prepaid Rentals</h4>
              <ul className="list-disc pl-6 space-y-1">
                <li>Partial refund available if cancelled in advance</li>
                <li>Cancellation fee may be charged</li>
                <li>Special rates may be non-refundable</li>
              </ul>
            </div>
          </div>
        </>
      )
    },
    {
      id: 'refund-process',
      title: 'Refund Process',
      icon: <FaMoneyBillWave />,
      content: (
        <>
          <p className="mb-3">
            When a refund is approved, the following process applies:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Refunds are processed to the original payment method used for booking</li>
            <li>Processing time is typically 5-10 business days</li>
            <li>Credit card refunds may take additional time to appear on your statement</li>
            <li>International refunds may be subject to currency exchange rates</li>
          </ul>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium mb-2">Refund Timeline:</h4>
            <ul className="list-disc pl-6 space-y-1">
              <li>Credit/Debit Cards: 5-10 business days</li>
              <li>PayPal: 3-5 business days</li>
              <li>Bank Transfers: 7-14 business days</li>
              <li>Travel Credits: Usually immediate</li>
            </ul>
          </div>
        </>
      )
    },
    {
      id: 'force-majeure',
      title: 'Force Majeure & Special Circumstances',
      icon: <FaExclamationTriangle />,
      content: (
        <>
          <p className="mb-3">
            In cases of force majeure or extraordinary circumstances, special cancellation terms may apply:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Natural disasters or severe weather events</li>
            <li>Government travel restrictions or advisories</li>
            <li>Public health emergencies</li>
            <li>Civil unrest or political instability</li>
            <li>Other circumstances beyond reasonable control</li>
          </ul>
          <div className="bg-red-50 border-l-4 border-red-400 p-4">
            <p className="text-sm text-red-700">
              During such events, SevenSea will work with service providers to offer maximum flexibility and assist affected travelers with rebooking or refunds as applicable.
            </p>
          </div>
        </>
      )
    },
    {
      id: 'travel-insurance',
      title: 'Travel Insurance',
      icon: <FaInfoCircle />,
      content: (
        <>
          <p className="mb-3">
            We strongly recommend purchasing travel insurance to protect your booking:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Coverage for trip cancellation and interruption</li>
            <li>Protection against unexpected medical expenses</li>
            <li>Coverage for lost or delayed baggage</li>
            <li>24/7 emergency assistance services</li>
          </ul>
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
            <p className="text-sm text-blue-700">
              Travel insurance must be purchased at the time of booking or within specified timeframes to be eligible for certain benefits, such as pre-existing condition coverage or cancel-for-any-reason options.
            </p>
          </div>
        </>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero Section with Background Image */}
      <div className="relative h-[60vh] overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url("/images/hero/cancellation-hero.jpg")',
            height: '120%',
            top: '-10%'
          }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-transparent" />
        
        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-center items-center px-4 text-center">
          <h1 className="text-4xl md:text-6xl text-white font-light mb-6">
            Cancellation Policy
          </h1>
          <p className="text-white/80">Last Updated: {lastUpdated}</p>
        </div>

        {/* Blending bottom section */}
        <div 
          className="absolute inset-x-0 bottom-0 z-20" 
          style={{
            height: '30%',
            background: 'linear-gradient(to bottom, transparent 0%, rgba(243, 244, 246, 0.5) 50%, rgb(243, 244, 246) 100%)',
            backdropFilter: 'blur(1px)'
          }}
        />
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 py-16 -mt-32 relative z-30">
        {/* Introduction */}
        <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-medium mb-4 text-gray-800">Introduction</h2>
          <div className="text-gray-600 space-y-4">
            <p>
              We understand that travel plans can change unexpectedly. This Cancellation Policy outlines the terms and conditions for cancelling or modifying bookings made through SevenSea's platform, including flights, hotels, tours, and vehicle rentals.
            </p>
            <p>
              Each service provider (airlines, hotels, tour operators, etc.) has their own specific cancellation terms. The policies outlined here are general guidelines, and the exact terms will be clearly displayed during the booking process.
            </p>
          </div>
        </div>

        {/* Policy Sections */}
        {policySections.map((section) => (
          <div key={section.id} id={section.id} className="bg-white rounded-xl shadow-xl p-6 md:p-8 mb-8">
            <div className="flex items-center mb-4">
              <div className="mr-3 text-xl text-blue-600">
                {section.icon}
              </div>
              <h2 className="text-2xl font-medium text-gray-800">{section.title}</h2>
            </div>
            <div className="text-gray-600">
              {section.content}
            </div>
          </div>
        ))}

        {/* Contact Information */}
        <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 mt-10">
          <h2 className="text-2xl font-medium mb-4 text-gray-800">Need Help?</h2>
          <p className="text-gray-600 mb-6">
            If you need to cancel or modify your booking, or have questions about our cancellation policies, please contact our customer support team:
          </p>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="font-medium mb-2">SevenSea Customer Support</p>
            <p>Email: support@sevensea.com</p>
            <p>Phone: +1 (555) 123-4567 (24/7)</p>
            <p>Live Chat: Available on our website</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CancellationPolicy; 