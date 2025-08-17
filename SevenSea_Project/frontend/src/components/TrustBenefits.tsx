import React from 'react';
import { FaHeadset, FaCreditCard, FaGift, FaTag, FaEyeSlash } from 'react-icons/fa';
import TranslatedText from './TranslatedText';

const benefits = [
  {
    icon: <FaHeadset className="text-3xl text-blue-600 mb-2" />,
    title: '24/7 Customer Support',
    desc: 'We are always here to help you with your travel needs.'
  },
  {
    icon: <FaCreditCard className="text-3xl text-green-600 mb-2" />,
    title: '100% Payment Options',
    desc: 'Multiple secure payment methods for your convenience.'
  },
  {
    icon: <FaGift className="text-3xl text-pink-600 mb-2" />,
    title: 'Rewards & Discounts',
    desc: 'Earn rewards and enjoy exclusive discounts on bookings.'
  },
  {
    icon: <FaTag className="text-3xl text-yellow-600 mb-2" />,
    title: 'Best Price Guarantee',
    desc: 'Find a better price? We will match it for you.'
  },
  {
    icon: <FaEyeSlash className="text-3xl text-gray-600 mb-2" />,
    title: 'No Hidden Charges',
    desc: 'Transparent pricing. No surprises at checkout.'
  }
];

const TrustBenefits: React.FC = () => (
  <section className="max-w-7xl mx-auto px-4 mb-12">
    <div className="grid grid-cols-1 md:grid-cols-5 gap-6 bg-white/95 rounded-xl shadow-md py-8 px-4 md:px-8">
      {benefits.map((benefit, idx) => (
        <div key={idx} className="flex flex-col items-center text-center p-4">
          {benefit.icon}
          <h4 className="font-semibold text-lg mb-1">
            <TranslatedText text={benefit.title} as="span" />
          </h4>
          <p className="text-gray-600 text-sm">
            <TranslatedText text={benefit.desc} as="span" />
          </p>
        </div>
      ))}
    </div>
  </section>
);

export default TrustBenefits;
