import React from 'react';
import { 
  FaCloud, 
  FaPaperPlane, 
  FaGlobeAmericas, 
  FaCompass, 
  FaMapMarkedAlt, 
  FaUmbrellaBeach, 
  FaSuitcase, 
  FaPlane, 
  FaHotel,
  FaSun,
  FaTree,
  FaMountain,
  FaWind,
  FaWater,
  FaPassport
} from 'react-icons/fa';

// Floating element pattern with clouds, planes, etc.
export const FloatingIcons: React.FC<{className?: string}> = ({className = ''}) => {
  return (
    <div className={`absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none ${className}`}>
      <div className="absolute left-[10%] top-[15%] text-gray-200 animate-float-slow">
        <FaCloud size={64} className="opacity-20" />
      </div>
      <div className="absolute right-[15%] top-[25%] text-gray-200 animate-float">
        <FaPaperPlane size={40} className="opacity-20 rotate-12" />
      </div>
      <div className="absolute left-[24%] top-[45%] text-gray-200 animate-float-reverse">
        <FaCloud size={50} className="opacity-10" />
      </div>
      <div className="absolute right-[30%] top-[35%] text-gray-200 animate-float-slow-reverse">
        <FaGlobeAmericas size={60} className="opacity-15" />
      </div>
      <div className="absolute left-[65%] top-[58%] text-gray-200 animate-float-slow">
        <FaCompass size={36} className="opacity-20 rotate-45" />
      </div>
      <div className="absolute right-[25%] top-[78%] text-gray-200 animate-float-reverse">
        <FaPaperPlane size={28} className="opacity-15 -rotate-12" />
      </div>
      <div className="absolute left-[50%] top-[65%] text-gray-200 animate-float-slow-reverse">
        <FaPassport size={36} className="opacity-10" />
      </div>
      <div className="absolute left-[75%] top-[85%] text-gray-200 animate-float">
        <FaCloud size={48} className="opacity-15" />
      </div>
    </div>
  );
};

// Flight Path pattern with animated plane
export const FlightPath: React.FC<{className?: string}> = ({className = ''}) => {
  return (
    <div className={`relative w-full h-36 overflow-hidden pointer-events-none ${className}`}>
      <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2">
        <div className="relative">
          <div className="absolute w-full border-t-2 border-dashed border-gray-200 opacity-20"></div>
          <div className="absolute w-full border-t-2 border-dashed border-gray-200 opacity-10" style={{top: '15px'}}></div>
          <div className="absolute w-full border-t-2 border-dashed border-gray-200 opacity-10" style={{top: '-15px'}}></div>
        </div>
      </div>
      <div className="absolute left-0 top-1/2 transform -translate-y-1/2 animate-plane-flight">
        <FaPlane size={28} className="text-gray-400 rotate-[30deg]" />
      </div>
      <div className="absolute left-0 top-1/2 transform -translate-y-1/2 animate-plane-flight-delayed opacity-20" style={{top: 'calc(50% + 15px)'}}>
        <FaPlane size={20} className="text-gray-300 rotate-[20deg]" />
      </div>
      <div className="absolute left-0 top-1/2 transform -translate-y-1/2 animate-plane-flight-early opacity-20" style={{top: 'calc(50% - 15px)'}}>
        <FaPlane size={20} className="text-gray-300 rotate-[35deg]" />
      </div>
      
      <div className="absolute w-3 h-3 rounded-full bg-gray-300 opacity-30 left-1/5 top-1/2 transform -translate-y-1/2"></div>
      <div className="absolute w-3 h-3 rounded-full bg-gray-300 opacity-30 left-2/5 top-1/2 transform -translate-y-1/2"></div>
      <div className="absolute w-3 h-3 rounded-full bg-gray-300 opacity-30 left-3/5 top-1/2 transform -translate-y-1/2"></div>
      <div className="absolute w-3 h-3 rounded-full bg-gray-300 opacity-30 left-4/5 top-1/2 transform -translate-y-1/2"></div>
    </div>
  );
};

// Dot Pattern with subtle gradient
export const DotPattern: React.FC<{className?: string}> = ({className = ''}) => {
  return (
    <div className={`absolute inset-0 z-0 pointer-events-none overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-repeat opacity-5" 
        style={{ 
          backgroundImage: 'radial-gradient(circle, black 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}
      ></div>
      <div className="absolute inset-0 bg-repeat opacity-3" 
        style={{ 
          backgroundImage: 'radial-gradient(circle, black 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          transform: 'rotate(5deg)'
        }}
      ></div>
    </div>
  );
};

// Travel Icons Row
export const TravelIconsRow: React.FC<{className?: string}> = ({className = ''}) => {
  return (
    <div className={`relative w-full opacity-15 overflow-hidden pointer-events-none ${className}`}>
      <div className="flex justify-between max-w-5xl mx-auto">
        <div className="animate-pulse-slow">
          <FaUmbrellaBeach size={30} className="text-gray-500" />
        </div>
        <div className="animate-pulse-slow delay-300">
          <FaMapMarkedAlt size={36} className="text-gray-500" />
        </div>
        <div className="animate-pulse-slow delay-600">
          <FaSuitcase size={30} className="text-gray-500" />
        </div>
        <div className="animate-pulse-slow delay-900">
          <FaSun size={36} className="text-gray-500" />
        </div>
        <div className="animate-pulse-slow delay-1200">
          <FaHotel size={30} className="text-gray-500" />
        </div>
        <div className="animate-pulse-slow delay-1500">
          <FaMountain size={34} className="text-gray-500" />
        </div>
        <div className="animate-pulse-slow delay-1800">
          <FaTree size={32} className="text-gray-500" />
        </div>
      </div>
    </div>
  );
};

// Nature Gradient Background
export const NatureGradient: React.FC<{className?: string}> = ({className = ''}) => {
  return (
    <div className={`absolute inset-0 z-0 pointer-events-none overflow-hidden ${className}`}>
      <div className="absolute top-0 right-0 w-full h-full opacity-5 bg-gradient-to-br from-blue-100 via-transparent to-green-100"></div>
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-5 bg-yellow-200 blur-3xl"></div>
      <div className="absolute top-1/3 left-1/4 w-60 h-60 rounded-full opacity-5 bg-blue-200 blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/3 w-80 h-80 rounded-full opacity-3 bg-green-200 blur-3xl"></div>
    </div>
  );
};

// Animation styles
export const AnimationStyles = () => {
  return (
    <style>{`
      /* Animation Keyframes */
      @keyframes float {
        0% { transform: translateY(0px); }
        50% { transform: translateY(-15px); }
        100% { transform: translateY(0px); }
      }
      
      @keyframes float-reverse {
        0% { transform: translateY(0px); }
        50% { transform: translateY(15px); }
        100% { transform: translateY(0px); }
      }
      
      @keyframes plane-flight {
        0% { transform: translateX(-50px) translateY(-50%); }
        100% { transform: translateX(calc(100vw + 50px)) translateY(-50%); }
      }
      
      @keyframes plane-flight-delayed {
        0% { transform: translateX(-50px) translateY(-50%); opacity: 0; }
        10% { opacity: 1; }
        100% { transform: translateX(calc(100vw + 50px)) translateY(-50%); }
      }
      
      @keyframes plane-flight-early {
        0% { transform: translateX(-50px) translateY(-50%); }
        90% { opacity: 1; }
        100% { transform: translateX(calc(100vw + 50px)) translateY(-50%); opacity: 0; }
      }
      
      @keyframes pulse-slow {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
      }
      
      /* Animation Classes */
      .animate-float {
        animation: float 6s ease-in-out infinite;
      }
      .animate-float-slow {
        animation: float 8s ease-in-out infinite;
      }
      .animate-float-reverse {
        animation: float-reverse 7s ease-in-out infinite;
      }
      .animate-float-slow-reverse {
        animation: float-reverse 9s ease-in-out infinite;
      }
      .animate-plane-flight {
        animation: plane-flight 20s linear infinite;
      }
      .animate-plane-flight-delayed {
        animation: plane-flight-delayed 24s linear infinite;
      }
      .animate-plane-flight-early {
        animation: plane-flight-early 18s linear infinite;
      }
      .animate-pulse-slow {
        animation: pulse-slow 4s ease-in-out infinite;
      }
      .delay-300 {
        animation-delay: 0.3s;
      }
      .delay-600 {
        animation-delay: 0.6s;
      }
      .delay-900 {
        animation-delay: 0.9s;
      }
      .delay-1200 {
        animation-delay: 1.2s;
      }
      .delay-1500 {
        animation-delay: 1.5s;
      }
      .delay-1800 {
        animation-delay: 1.8s;
      }
    `}</style>
  );
};

export default {
  FloatingIcons,
  FlightPath,
  DotPattern,
  TravelIconsRow,
  NatureGradient,
  AnimationStyles
}; 