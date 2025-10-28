import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Listing } from '../types';
import api from '../utils/api';
import { toast } from 'react-toastify';

interface ListingCardProps {
  listing: Listing;
  onFavoriteChange?: () => void;
}

const ListingCard: React.FC<ListingCardProps> = ({ listing, onFavoriteChange }) => {
  const { user } = useAuth();
  const [isFavorite, setIsFavorite] = useState(
    user?.favorites?.includes(listing._id) || false
  );
  const [loading, setLoading] = useState(false);

  const handleFavoriteToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      toast.error('Please login to add favorites');
      return;
    }

    setLoading(true);
    try {
      if (isFavorite) {
        await api.delete(`/favorites/${listing._id}`);
        setIsFavorite(false);
        toast.success('Removed from favorites');
      } else {
        await api.post(`/favorites/${listing._id}`);
        setIsFavorite(true);
        toast.success('Added to favorites');
      }
      onFavoriteChange?.();
    } catch (error) {
      toast.error('Failed to update favorites');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
    >
      <Link to={`/listing/${listing._id}`}>
        <div className="relative">
          <img
            src={listing.images[0] ? 
              (listing.images[0].startsWith('http') ? listing.images[0] : `http://localhost:5001/uploads/${listing.images[0]}`) 
              : 'https://via.placeholder.com/400x300/6B7280/FFFFFF?text=No+Image'
            }
            alt={listing.title}
            className="w-full h-48 object-cover"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1">
            {listing.isHotDeal && (
              <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                Hot Deal
              </span>
            )}
            {listing.badges.map((badge, index) => (
              <span
                key={index}
                className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium"
              >
                {badge}
              </span>
            ))}
          </div>

          {/* Favorite Button */}
          <button
            onClick={handleFavoriteToggle}
            disabled={loading}
            className="absolute top-3 right-3 p-2 bg-white dark:bg-gray-800 rounded-full shadow-md hover:shadow-lg transition-shadow"
          >
            <motion.svg
              animate={{ scale: isFavorite ? 1.2 : 1 }}
              className={`w-5 h-5 ${isFavorite ? 'text-red-500' : 'text-gray-400'}`}
              fill={isFavorite ? 'currentColor' : 'none'}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </motion.svg>
          </button>
        </div>

        <div className="p-4">
          <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2 truncate">
            {listing.title}
          </h3>
          
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl font-bold text-primary-500">
              ₹{listing.price.toLocaleString()}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {listing.year}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-3">
            <span>{listing.brand} {listing.model}</span>
            <span>{listing.mileage.toLocaleString()} km</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {listing.location}
            </span>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              listing.condition === 'Excellent' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
              listing.condition === 'Good' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
              listing.condition === 'Fair' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
              'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
            }`}>
              {listing.condition}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ListingCard;