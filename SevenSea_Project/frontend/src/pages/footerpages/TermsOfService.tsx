import React, { useEffect } from 'react';
import { FaGavel, FaUserCircle, FaShieldAlt, FaMoneyBill, FaExclamationTriangle, FaGlobe, FaBalanceScale, FaInfoCircle } from 'react-icons/fa';

const TermsOfService: React.FC = () => {
  const lastUpdated = "26-04-25";

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Terms of Service sections
  const termsSections = [
    {
      id: 'acceptance',
      title: 'Acceptance of Terms',
      icon: <FaGavel className="text-gray-600" />,
      content: (
        <div className="space-y-4">
          <p>
            By accessing or using the SevenSea website, mobile application, or any services offered by SevenSea (collectively, the "Services"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you must not access or use our Services.
          </p>
          <p>
            These Terms constitute a legally binding agreement between you and SevenSea regarding your use of the Services. You must be at least 18 years old to use our Services. By using our Services, you represent and warrant that you meet all eligibility requirements.
          </p>
          <p>
            SevenSea may modify these Terms at any time. All changes will be effective immediately upon posting to our website. By continuing to use our Services after any changes to these Terms, you accept such changes.
          </p>
        </div>
      ),
    },
    {
      id: 'account',
      title: 'User Accounts',
      icon: <FaUserCircle className="text-gray-600" />,
      content: (
        <div className="space-y-4">
          <p>
            To access certain features of our Services, you may be required to create an account. When creating your account, you must provide accurate and complete information. You are solely responsible for the activity that occurs on your account, and you must keep your account password secure.
          </p>
          <p>
            You must notify SevenSea immediately of any breach of security or unauthorized use of your account. SevenSea will not be liable for any losses caused by any unauthorized use of your account.
          </p>
          <p>
            You may never use another user's account without permission. SevenSea reserves the right to suspend or terminate your account if any information provided during the registration process or thereafter proves to be inaccurate, not current, or incomplete.
          </p>
        </div>
      ),
    },
    {
      id: 'bookings',
      title: 'Bookings and Reservations',
      icon: <FaMoneyBill className="text-gray-600" />,
      content: (
        <div className="space-y-4">
          <p>
            SevenSea acts as an intermediary between you and travel service providers such as airlines, hotels, tour operators, car rental companies, and other third-party suppliers. By making a booking through our Services, you enter into a contract directly with the travel service provider, not with SevenSea.
          </p>
          <p>
            When you make a booking:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>You agree to review all booking details before confirming your purchase</li>
            <li>You accept all terms and conditions of the travel service provider, including cancellation policies and fees</li>
            <li>You represent that all information provided for booking is accurate and complete</li>
            <li>You acknowledge that some bookings are non-refundable or non-transferable</li>
          </ul>
          <p className="mt-3">
            SevenSea cannot guarantee the accuracy of information provided by travel service providers. We strongly recommend that you verify all booking details directly with the travel service provider before finalizing your purchase.
          </p>
        </div>
      ),
    },
    {
      id: 'payments',
      title: 'Payments and Fees',
      icon: <FaMoneyBill className="text-gray-600" />,
      content: (
        <div className="space-y-4">
          <p>
            All payments for bookings made through our Services are processed securely. By providing your payment information, you authorize us to charge the applicable fees to your selected payment method.
          </p>
          <p>
            The total price for your booking will include:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>The base price of the travel service</li>
            <li>Applicable taxes and fees imposed by the travel service provider</li>
            <li>Service fees charged by SevenSea</li>
            <li>Any additional fees for optional services you select</li>
          </ul>
          <p className="mt-3">
            All prices are displayed in your selected currency. Currency conversion rates are based on public sources and should be considered estimates only. Your financial institution may apply different exchange rates or additional fees when processing international transactions.
          </p>
          <p className="mt-3">
            Refunds, if applicable, will be processed according to the cancellation policy of the travel service provider. SevenSea service fees are generally non-refundable.
          </p>
        </div>
      ),
    },
    {
      id: 'conduct',
      title: 'User Conduct',
      icon: <FaExclamationTriangle className="text-gray-600" />,
      content: (
        <div className="space-y-4">
          <p>
            You agree not to use our Services for any unlawful purpose or in any way that could damage, disable, overburden, or impair our Services. Prohibited activities include, but are not limited to:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Using our Services for any illegal or unauthorized purpose</li>
            <li>Attempting to interfere with or compromise the system integrity or security</li>
            <li>Submitting false or misleading information</li>
            <li>Impersonating any person or entity</li>
            <li>Collecting or harvesting user data without permission</li>
            <li>Engaging in any automated use of the system, such as using scripts to send comments or messages</li>
            <li>Using our Services in a manner that could interfere with, disrupt, negatively affect, or inhibit other users from fully enjoying our Services</li>
          </ul>
          <p className="mt-3">
            SevenSea reserves the right to investigate and take appropriate legal action against anyone who, in SevenSea's sole discretion, violates this provision, including removing prohibited content, suspending or terminating accounts, and reporting violators to law enforcement authorities.
          </p>
        </div>
      ),
    },
    {
      id: 'intellectual-property',
      title: 'Intellectual Property',
      icon: <FaBalanceScale className="text-gray-600" />,
      content: (
        <div className="space-y-4">
          <p>
            Our Services and their contents, features, and functionality are owned by SevenSea, its licensors, or other providers and are protected by copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.
          </p>
          <p>
            You may not:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of the material on our Services</li>
            <li>Delete or alter any copyright, trademark, or other proprietary rights notices from copies of materials from our Services</li>
            <li>Access or use for any commercial purposes any part of our Services</li>
          </ul>
          <p className="mt-3">
            If you provide suggestions, ideas, feedback, or recommendations to SevenSea regarding our Services ("Feedback"), SevenSea will own all right, title, and interest in and to this Feedback, and you hereby assign all of your right, title, and interest in and to such Feedback to SevenSea.
          </p>
        </div>
      ),
    },
    {
      id: 'disclaimers',
      title: 'Disclaimers and Limitations of Liability',
      icon: <FaShieldAlt className="text-gray-600" />,
      content: (
        <div className="space-y-4">
          <p>
            THE SERVICES ARE PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS. SEVENSEA EXPRESSLY DISCLAIMS ALL WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
          </p>
          <p>
            SevenSea makes no warranty that:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>The Services will meet your requirements</li>
            <li>The Services will be uninterrupted, timely, secure, or error-free</li>
            <li>The results that may be obtained from the use of the Services will be accurate or reliable</li>
            <li>The quality of any products, services, information, or other material purchased or obtained by you through the Services will meet your expectations</li>
          </ul>
          <p className="mt-3">
            IN NO EVENT SHALL SEVENSEA, ITS OFFICERS, DIRECTORS, EMPLOYEES, OR AGENTS, BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL OR PUNITIVE DAMAGES, INCLUDING WITHOUT LIMITATION, LOSS OF PROFITS, DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, RESULTING FROM YOUR ACCESS TO OR USE OF OR INABILITY TO ACCESS OR USE THE SERVICES.
          </p>
          <p className="mt-3">
            SEVENSEA'S TOTAL LIABILITY TO YOU FOR ALL CLAIMS ARISING FROM OR RELATING TO THESE TERMS OR YOUR USE OF THE SERVICES IS LIMITED TO THE AMOUNT PAID BY YOU TO SEVENSEA DURING THE TWELVE (12) MONTH PERIOD PRIOR TO SUCH CLAIM.
          </p>
        </div>
      ),
    },
    {
      id: 'governing-law',
      title: 'Governing Law and Dispute Resolution',
      icon: <FaGlobe className="text-gray-600" />,
      content: (
        <div className="space-y-4">
          <p>
            These Terms shall be governed by and construed in accordance with the laws of [Jurisdiction], without regard to its conflict of law provisions.
          </p>
          <p>
            Any dispute arising out of or relating to these Terms or your use of the Services shall first be attempted to be resolved through good faith negotiations. If such dispute cannot be resolved through negotiations, it shall be submitted to binding arbitration in accordance with the rules of [Arbitration Association] by one arbitrator appointed in accordance with said rules.
          </p>
          <p>
            The place of arbitration shall be [City, Country]. The language of the arbitration shall be English. The arbitrator's decision shall be final and binding and may be entered as a judgment in any court of competent jurisdiction.
          </p>
          <p className="mt-3">
            To the extent permitted by applicable law, you agree to waive any right to participate in a class action lawsuit or class-wide arbitration against SevenSea.
          </p>
        </div>
      ),
    },
    {
      id: 'termination',
      title: 'Termination',
      icon: <FaInfoCircle className="text-gray-600" />,
      content: (
        <div className="space-y-4">
          <p>
            SevenSea may terminate or suspend your account and bar access to the Services immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.
          </p>
          <p>
            If you wish to terminate your account, you may simply discontinue using the Services, or notify us that you wish to delete your account.
          </p>
          <p>
            All provisions of the Terms which by their nature should survive termination shall survive termination, including, without limitation, ownership provisions, warranty disclaimers, indemnity, and limitations of liability.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero Section with Background Image */}
      <div className="relative h-[60vh] overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url("/images/hero/terms-hero.jpg")',
            height: '120%',
            top: '-10%'
          }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-transparent" />
        
        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-center items-center px-4 text-center">
          <h1 className="text-4xl md:text-6xl text-white font-light mb-6">
            Terms of Service
          </h1>
          <p className="text-xl text-white/80 max-w-3xl">
            Please read these Terms of Service carefully before using our platform
          </p>
          <p className="text-white/80 mt-4">Last Updated: {lastUpdated}</p>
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
      <div className="max-w-7xl mx-auto px-4 py-16 -mt-32 relative z-30">
        {/* Introduction */}
        <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-medium mb-4 text-gray-800">Introduction</h2>
          <p className="text-gray-600">
            Welcome to SevenSea! These Terms of Service govern your use of the SevenSea website, mobile applications, and services offered by SevenSea. By accessing or using our services, you agree to be bound by these Terms. If you disagree with any part of the terms, you may not access our services.
          </p>
          <p className="text-gray-600 mt-4">
            We reserve the right to update or change these Terms at any time without notice. Your continued use of our Services after we post any modifications to the Terms will constitute your acknowledgment of the modifications and your consent to abide by the modified Terms.
          </p>
        </div>
        
        {/* Terms Sections */}
        <div className="space-y-8">
          {termsSections.map((section) => (
            <div key={section.id} id={section.id} className="bg-white rounded-xl shadow-xl p-6 md:p-8">
              <div className="flex items-center mb-4">
                <div className="mr-3 text-xl text-blue-600">{section.icon}</div>
                <h2 className="text-2xl font-medium text-gray-800">{section.title}</h2>
              </div>
              <div className="text-gray-600">
                {section.content}
              </div>
            </div>
          ))}
        </div>
        
        {/* Contact Section */}
        <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 mt-10">
          <h2 className="text-2xl font-medium mb-4 text-gray-800">Need Help?</h2>
          <p className="text-gray-600 mb-6">
            If you have any questions about these Terms of Service, please contact us at:
          </p>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="font-medium mb-2">SevenSea Legal Team</p>
            <p>Email: legal@sevensea.com</p>
            <p>Address: 123 Travel Street, Destination City, 10001</p>
            <p>Phone: +1 (555) 123-4567</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService; 