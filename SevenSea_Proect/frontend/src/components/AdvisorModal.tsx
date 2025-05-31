import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaPhone, FaEnvelope, FaTimes, FaUserTie } from 'react-icons/fa';
import { Advisor, advisorService } from '../services/advisor.service';

interface AdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  location: string;
  activity: string;
  onSelectAdvisor: (advisor: Advisor) => void;
}

export const AdvisorModal: React.FC<AdvisorModalProps> = ({
  isOpen,
  onClose,
  location,
  activity,
  onSelectAdvisor
}) => {
  const [advisors, setAdvisors] = useState<Advisor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      setError(null);
      advisorService.generateAdvisors(location, activity)
        .then(setAdvisors)
        .catch(err => {
          console.error('Error fetching advisors:', err);
          setError('Failed to load advisors. Please try again.');
        })
        .finally(() => setLoading(false));
    }
  }, [isOpen, location, activity]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          onClick={e => e.stopPropagation()}
        >
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">Select Your Trip Advisor</h2>
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700 !bg-transparent !border-0 !p-0 !shadow-none"
                style={{ backgroundColor: 'transparent', border: 'none', padding: 0 }}
              >
                <FaTimes className="text-xl" />
              </button>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-12 space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <FaUserTie className="text-2xl text-black" />
                  </div>
                </div>
                <div className="text-center space-y-2">
                  <p className="text-lg font-medium">Finding the Best Advisors for You</p>
                  <p className="text-sm text-gray-500">We're matching you with experienced guides in {location}</p>
                </div>
              </div>
            ) : error ? (
              <div className="text-center py-12 text-red-500">
                {error}
              </div>
            ) : (
              <div className="space-y-6">
                {advisors.map(advisor => (
                  <motion.div
                    key={advisor.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold">{advisor.name}</h3>
                        <div className="flex items-center gap-1 text-yellow-500 my-1">
                          <FaStar />
                          <span className="text-gray-700">{advisor.rating}</span>
                          <span className="text-gray-500 text-sm">({advisor.experience})</span>
                        </div>
                      </div>
                      <button
                        onClick={() => onSelectAdvisor(advisor)}
                        className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition-colors !border-0"
                        style={{ border: 'none', backgroundColor: 'black' }}
                      >
                        Select
                      </button>
                    </div>

                    <p className="text-gray-600 my-2">{advisor.bio}</p>

                    <div className="flex flex-wrap gap-2 my-2">
                      {advisor.specialties.map((specialty, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-sm"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-4 mt-3 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <FaPhone />
                        <span>{advisor.phone}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FaEnvelope />
                        <span>{advisor.email}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}; 