import React, { useState, useEffect } from 'react';
import { FaChevronDown, FaChevronUp, FaPlane, FaHotel, FaRoute, FaCar, FaMotorcycle, FaUserFriends, FaCreditCard, FaCalendarAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

// FAQ item component with animation
interface FAQItemProps {
  question: string;
  answer: string;
  icon: React.ReactNode;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, icon }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 py-4">
      <button
        className="flex items-center justify-between w-full text-left bg-transparent hover:bg-transparent border-none !p-0"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center">
          <div className="mr-3 text-xl text-gray-600">{icon}</div>
          <h3 className="text-lg font-medium text-gray-900">{question}</h3>
        </div>
        <div>
          {isOpen ? <FaChevronUp className="text-gray-500" /> : <FaChevronDown className="text-gray-500" />}
        </div>
      </button>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="py-3 pl-10 pr-4 text-gray-600">
          {answer}
        </div>
      </motion.div>
    </div>
  );
};

interface FAQData {
  category: string;
  items: Array<{
    question: string;
    answer: string;
    icon: React.ReactNode;
  }>;
}

const FAQs: React.FC = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // All FAQ data
  const faqData: FAQData[] = [
    {
      category: 'Booking Process',
      items: [
        {
          question: 'How do I book a flight on SevenSea?',
          answer: 'Booking a flight on SevenSea is simple. Use our search bar to enter your departure and arrival locations, your travel dates, and the number of passengers. Browse through the available options, select your preferred flight, and follow the checkout process. You will receive a confirmation email once your booking is complete.',
          icon: <FaPlane />
        },
        {
          question: 'Can I book a hotel and flight together?',
          answer: 'Yes, you can book hotels and flights together on our platform. After searching for flights, you will have the option to add a hotel to your booking. This often results in better rates compared to booking separately.',
          icon: <FaHotel />
        },
        {
          question: 'How far in advance should I book my trip?',
          answer: 'For domestic flights, we recommend booking 1-3 months in advance. For international flights, 2-8 months is ideal. For hotels and tours, booking 2-3 months ahead usually offers the best prices and availability, especially during peak season.',
          icon: <FaCalendarAlt />
        }
      ]
    },
    {
      category: 'Payments & Pricing',
      items: [
        {
          question: 'What payment methods do you accept?',
          answer: 'We accept all major credit and debit cards including Visa, MasterCard, American Express, and Discover. We also support PayPal, Google Pay, and Apple Pay. For customers in India, we accept UPI, NetBanking, and mobile wallets like Paytm.',
          icon: <FaCreditCard />
        },
        {
          question: 'Why do prices change when I search at different times?',
          answer: 'Flight and hotel prices are dynamic and change based on availability, demand, season, and how far in advance you are booking. Airlines and hotels use sophisticated pricing algorithms that adjust rates in real-time. We always display the most current prices available from our providers.',
          icon: <FaCreditCard />
        },
        {
          question: 'Are there any hidden fees?',
          answer: 'We strive for complete transparency in our pricing. The final price shown during checkout includes all mandatory fees and taxes. Optional add-ons like travel insurance, extra baggage, or seat selection may have additional costs that are clearly indicated before payment.',
          icon: <FaCreditCard />
        }
      ]
    },
    {
      category: 'Tours & Activities',
      items: [
        {
          question: 'How do I select a local advisor for my tour?',
          answer: 'You can select a local advisor when booking tours on our platform. After selecting your preferred tour, you will see an option to "Get Local Expert Advisor" before proceeding to checkout. You can view profiles of available advisors and select one based on their expertise and ratings.',
          icon: <FaUserFriends />
        },
        {
          question: 'What is included in tour packages?',
          answer: 'Our tour packages typically include transportation, accommodations, guided activities, and some meals as specified in the tour details. Each tour has a "What is Included" section that lists exactly what is covered. Additional expenses like optional activities, some meals, and personal expenditures are typically not included.',
          icon: <FaRoute />
        },
        {
          question: 'Can I customize a tour package?',
          answer: 'Yes, many of our tour packages offer customization options. Look for the "Customizable" tag when browsing tours. You can adjust the duration, add or remove activities, upgrade accommodations, or request special arrangements. Contact our customer support for assistance with custom requests.',
          icon: <FaRoute />
        }
      ]
    },
    {
      category: 'Transportation Rentals',
      items: [
        {
          question: 'What do I need to rent a car?',
          answer: 'To rent a car, you will need a valid driver license, a credit card in the main driver name, and typically you must be at least 21 years old (25 for some vehicle types). International travelers may need an International Driving Permit along with their national license. Specific requirements vary by location and rental company.',
          icon: <FaCar />
        },
        {
          question: 'Can I pick up a rental car at one location and return it at another?',
          answer: 'Yes, one-way car rentals are available with most of our car rental partners. This option may incur an additional one-way fee, which will be displayed during the booking process. The fee varies depending on the distance between locations and the rental company policies.',
          icon: <FaCar />
        },
        {
          question: 'What documents do I need to rent a bike?',
          answer: 'For bike rentals, you typically need a valid driver license with appropriate motorcycle endorsement, a credit card for the security deposit, and you must be at least 18 years old (21 for higher-powered models). For international rentals, an International Driving Permit may be required along with your national license.',
          icon: <FaMotorcycle />
        }
      ]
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
            backgroundImage: 'url("/images/hero/faq-hero.jpg")',
            height: '120%',
            top: '-10%'
          }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-transparent" />
        
        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-center items-center px-4 text-center">
          <h1 className="text-4xl md:text-6xl text-white font-light mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-white/80 max-w-3xl">
            Find answers to common questions about our services, booking process, and travel policies
          </p>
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

      {/* FAQ Content */}
      <div className="max-w-7xl mx-auto px-4 py-16 -mt-32 relative z-30">
        <div className="bg-white rounded-xl shadow-xl p-6 md:p-8">
          {faqData.map((category, index) => (
            <div key={index} className="mb-10">
              <h2 className="text-2xl font-medium mb-6 pb-2 border-b border-gray-200 text-gray-800">{category.category}</h2>
              <div className="space-y-2">
                {category.items.map((item, itemIndex) => (
                  <FAQItem 
                    key={itemIndex}
                    question={item.question}
                    answer={item.answer}
                    icon={item.icon}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="bg-white rounded-xl shadow-md p-6 md:p-8 mt-10">
          <h2 className="text-2xl font-medium mb-6">Still have questions?</h2>
          <p className="text-gray-600 mb-6">
            Our customer support team is here to help you with any questions or concerns you may have.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <a 
              href="/footerpages/customer-support" 
              className="px-6 py-3 bg-black text-white text-center rounded-md hover:bg-gray-900 transition-colors"
            >
              Contact Support
            </a>
            <a 
              href="mailto:support@sevensea.com" 
              className="px-6 py-3 border border-gray-300 text-gray-700 text-center rounded-md hover:bg-gray-50 transition-colors"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQs; 