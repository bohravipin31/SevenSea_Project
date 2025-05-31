import React, { useEffect } from 'react';
import { FaShieldAlt, FaDatabase, FaUserShield, FaGlobe, FaMobileAlt, FaCookieBite, FaExclamationTriangle, FaEnvelope, FaClipboardList, FaUsersCog } from 'react-icons/fa';

const PrivacyPolicy: React.FC = () => {
  const lastUpdated = "26-04-25";

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const policySections = [
    {
      id: 'information-collection',
      title: 'Information We Collect',
      icon: <FaDatabase />,
      content: (
        <>
          <p className="mb-3">
            We collect several types of information from and about users of our platform, including:
          </p>
          <ul className="list-disc pl-6 mb-3 space-y-2">
            <li>
              <strong>Personal information:</strong> Name, email address, postal address, phone number, date of birth, passport information, and payment details when you create an account, book travel services, or contact our customer support.
            </li>
            <li>
              <strong>Travel preferences:</strong> Information about your travel interests, accommodation preferences, dietary requirements, and special assistance needs.
            </li>
            <li>
              <strong>Booking information:</strong> Details of your bookings, including destinations, travel dates, accommodation details, and any special requests.
            </li>
            <li>
              <strong>Device and usage information:</strong> Information about how you access and use our platform, including device type, browser type, IP address, operating system, and app usage data.
            </li>
            <li>
              <strong>Location data:</strong> With your consent, we may collect precise location data to provide location-based services.
            </li>
            <li>
              <strong>Communications:</strong> Records of your communications with us, including emails, chat logs, and call recordings for customer service purposes.
            </li>
          </ul>
          <p>
            We collect this information directly from you when you provide it to us, automatically as you navigate through our platform, and from third parties such as our business partners and service providers.
          </p>
        </>
      )
    },
    {
      id: 'use-of-information',
      title: 'How We Use Your Information',
      icon: <FaUserShield />,
      content: (
        <>
          <p className="mb-3">
            We use the information we collect for various purposes, including:
          </p>
          <ul className="list-disc pl-6 mb-3 space-y-2">
            <li>
              <strong>Providing our services:</strong> Processing your bookings, managing your account, responding to your inquiries, and providing customer support.
            </li>
            <li>
              <strong>Personalization:</strong> Tailoring your experience on our platform by showing personalized content, recommendations, and offers based on your preferences and past bookings.
            </li>
            <li>
              <strong>Communication:</strong> Sending booking confirmations, itinerary updates, travel alerts, and responding to your inquiries.
            </li>
            <li>
              <strong>Marketing:</strong> With your consent, sending promotional materials, newsletters, and information about special offers and promotions that may interest you.
            </li>
            <li>
              <strong>Improving our services:</strong> Analyzing usage patterns and trends to enhance our platform's functionality, user experience, and service offerings.
            </li>
            <li>
              <strong>Security and fraud prevention:</strong> Detecting, preventing, and addressing technical issues, fraud, and illegal activities.
            </li>
            <li>
              <strong>Legal obligations:</strong> Complying with legal requirements, such as tax reporting, and responding to legal requests from authorities.
            </li>
          </ul>
        </>
      )
    },
    {
      id: 'information-sharing',
      title: 'Information Sharing and Disclosure',
      icon: <FaUsersCog />,
      content: (
        <>
          <p className="mb-3">
            We may share your personal information with:
          </p>
          <ul className="list-disc pl-6 mb-3 space-y-2">
            <li>
              <strong>Service providers:</strong> Airlines, hotels, tour operators, car rental companies, and other travel service providers necessary to complete your bookings.
            </li>
            <li>
              <strong>Business partners:</strong> Companies we partner with to offer integrated services, joint promotions, or co-branded initiatives.
            </li>
            <li>
              <strong>Payment processors:</strong> Financial institutions and payment service providers to process your payments.
            </li>
            <li>
              <strong>Analytics providers:</strong> Companies that help us analyze how our platform is used to improve our services.
            </li>
            <li>
              <strong>Legal authorities:</strong> Government agencies, law enforcement, and other parties when required by law or to protect our rights and safety.
            </li>
          </ul>
          <p className="mb-3">
            We do not sell your personal information to third parties. Any third parties with whom we share your information are contractually required to maintain its confidentiality and security.
          </p>
        </>
      )
    },
    {
      id: 'cookies',
      title: 'Cookies and Tracking Technologies',
      icon: <FaCookieBite />,
      content: (
        <>
          <p className="mb-3">
            We use cookies and similar tracking technologies to collect and track information about your browsing activities on our platform. These technologies help us:
          </p>
          <ul className="list-disc pl-6 mb-3 space-y-2">
            <li>Remember your preferences and settings</li>
            <li>Understand how you use our platform</li>
            <li>Improve our services based on your browsing habits</li>
            <li>Provide personalized content and recommendations</li>
            <li>Measure the effectiveness of our marketing campaigns</li>
            <li>Detect and prevent fraud</li>
          </ul>
          <p className="mb-3">
            You can manage your cookie preferences through your browser settings. However, disabling certain cookies may limit your ability to use some features of our platform.
          </p>
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-3">
            <p className="text-sm text-yellow-700">
              For detailed information about the specific cookies we use, their purposes, and how to manage them, please refer to our Cookie Policy.
            </p>
          </div>
        </>
      )
    },
    {
      id: 'data-security',
      title: 'Data Security',
      icon: <FaShieldAlt />,
      content: (
        <>
          <p className="mb-3">
            We implement appropriate technical and organizational measures to protect your personal information from unauthorized access, disclosure, alteration, and destruction. These measures include:
          </p>
          <ul className="list-disc pl-6 mb-3 space-y-2">
            <li>Encrypting sensitive information during transmission using SSL technology</li>
            <li>Maintaining secure servers and networks protected by firewalls</li>
            <li>Restricting access to personal information to authorized personnel</li>
            <li>Regular security assessments and penetration testing</li>
            <li>Employee training on data security and privacy practices</li>
          </ul>
          <p className="mb-3">
            While we strive to protect your personal information, no method of transmission over the Internet or electronic storage is 100% secure. We cannot guarantee absolute security of your data.
          </p>
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
            <p className="text-sm text-blue-700">
              We recommend using strong, unique passwords for your SevenSea account and enabling two-factor authentication where available to enhance the security of your account.
            </p>
          </div>
        </>
      )
    },
    {
      id: 'international-transfers',
      title: 'International Data Transfers',
      icon: <FaGlobe />,
      content: (
        <>
          <p className="mb-3">
            SevenSea operates globally, and your information may be transferred to, stored, and processed in countries other than your country of residence. These countries may have data protection laws that differ from those in your country.
          </p>
          <p className="mb-3">
            When we transfer your information to other countries, we take appropriate measures to ensure that your personal information remains protected in accordance with this Privacy Policy and applicable law. These measures include:
          </p>
          <ul className="list-disc pl-6 mb-3 space-y-2">
            <li>Implementing standard contractual clauses approved by relevant data protection authorities</li>
            <li>Transferring data to countries that have been deemed to provide an adequate level of protection</li>
            <li>Obtaining your consent for certain transfers</li>
          </ul>
          <p>
            By using our platform, you consent to the transfer of your information to countries outside your country of residence, including the United States, where different data protection standards may apply.
          </p>
        </>
      )
    },
    {
      id: 'your-rights',
      title: 'Your Privacy Rights',
      icon: <FaClipboardList />,
      content: (
        <>
          <p className="mb-3">
            Depending on your location, you may have certain rights regarding your personal information, including:
          </p>
          <ul className="list-disc pl-6 mb-3 space-y-2">
            <li><strong>Access:</strong> Request access to your personal information</li>
            <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
            <li><strong>Deletion:</strong> Request deletion of your personal information</li>
            <li><strong>Restriction:</strong> Request restriction of processing of your personal information</li>
            <li><strong>Data portability:</strong> Request transfer of your personal information to another service provider</li>
            <li><strong>Objection:</strong> Object to processing of your personal information</li>
            <li><strong>Withdrawal of consent:</strong> Withdraw consent where processing is based on consent</li>
          </ul>
          <p className="mb-3">
            To exercise these rights, please contact us through the methods provided in the "Contact Us" section. We will respond to your request within the timeframe required by applicable law.
          </p>
          <p>
            Please note that certain information may be exempt from such requests in some circumstances, such as when we need to keep processing your information for our legitimate interests or to comply with a legal obligation.
          </p>
        </>
      )
    },
    {
      id: 'children-privacy',
      title: 'Children\'s Privacy',
      icon: <FaExclamationTriangle />,
      content: (
        <>
          <p className="mb-3">
            Our services are not directed to individuals under the age of 16, and we do not knowingly collect personal information from children under 16. If you are a parent or guardian and believe that your child has provided us with personal information, please contact us immediately. If we become aware that we have collected personal information from a child under 16 without verification of parental consent, we will take steps to remove that information from our servers.
          </p>
          <div className="bg-red-50 border-l-4 border-red-400 p-4">
            <p className="text-sm text-red-700">
              In some cases, when booking travel for minors, parents or guardians may provide information about children for booking purposes. This information is only used to complete the booking and provide appropriate services.
            </p>
          </div>
        </>
      )
    },
    {
      id: 'third-party-links',
      title: 'Third-Party Links and Services',
      icon: <FaMobileAlt />,
      content: (
        <>
          <p className="mb-3">
            Our platform may contain links to third-party websites, services, or applications that are not operated by us. When you click on a third-party link, you will be directed to that third party's site. We strongly advise you to review the privacy policy of every site you visit.
          </p>
          <p className="mb-3">
            We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services. Including a link on our platform does not imply our endorsement of the linked site.
          </p>
          <p>
            In some cases, you may choose to use third-party authentication services (like Google or Facebook) to sign in to our platform. In such cases, these services may share certain information with SevenSea according to your privacy settings with those services.
          </p>
        </>
      )
    },
    {
      id: 'policy-changes',
      title: 'Changes to This Privacy Policy',
      icon: <FaEnvelope />,
      content: (
        <>
          <p className="mb-3">
            We may update this Privacy Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. When we make changes, we will update the "Last Updated" date at the top of this Privacy Policy and notify you through a notice on our platform, by email, or through other appropriate means.
          </p>
          <p className="mb-3">
            We encourage you to review this Privacy Policy periodically to stay informed about how we collect, use, and protect your personal information.
          </p>
          <p>
            Your continued use of our platform after we post any modifications to the Privacy Policy will constitute your acknowledgment of the modifications and your consent to the updated terms.
          </p>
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
            backgroundImage: 'url("/images/hero/privacy-hero.jpg")',
            height: '120%',
            top: '-10%'
          }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-transparent" />
        
        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-center items-center px-4 text-center">
          <h1 className="text-4xl md:text-6xl text-white font-light mb-6">
            Privacy Policy
          </h1>
          <p className="text-xl text-white/80 max-w-3xl">
            Your privacy is important to us. Learn how we protect and manage your personal information.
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
          <div className="text-gray-600 space-y-4">
            <p>
              This Privacy Policy describes how SevenSea collects, uses, and shares your personal information when you use our website, mobile applications, and services. We are committed to protecting your privacy and ensuring you understand how your information is handled.
            </p>
            <p>
              By using our services, you agree to the collection and use of information in accordance with this policy. We will not use or share your information with anyone except as described in this Privacy Policy.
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

        {/* Contact Section */}
        <div className="bg-white rounded-xl shadow-xl p-6 md:p-8 mt-10">
          <h2 className="text-2xl font-medium mb-4 text-gray-800">Need Help?</h2>
          <p className="text-gray-600 mb-6">
            If you have any questions about this Privacy Policy or our data practices, please contact us at:
          </p>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="font-medium mb-2">SevenSea Privacy Team</p>
            <p>Email: privacy@sevensea.com</p>
            <p>Address: 123 Travel Street, Destination City, 10001</p>
            <p>Phone: +1 (555) 123-4567</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy; 