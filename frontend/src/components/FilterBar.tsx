import React from 'react';
import { FilterState } from '../types';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, onFilterChange }) => {
  const handleFilterChange = (key: keyof FilterState, value: any) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const vehicleTypes = [
    { value: '', label: 'All Types', icon: '🚗' },
    { value: 'Car', label: 'Cars', icon: '🚗' },
    { value: 'Bike', label: 'Bikes', icon: '🏍️' }
  ];

  const sortOptions = [
    { value: 'latest', label: 'Latest First' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg mb-8">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Filter & Sort
      </h3>

      {/* Vehicle Type */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Vehicle Type
        </label>
        <div className="flex flex-wrap gap-2">
          {vehicleTypes.map((type) => (
            <button
              key={type.value}
              onClick={() => handleFilterChange('vehicleType', type.value)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full border transition-colors ${
                filters.vehicleType === type.value
                  ? 'bg-primary-500 text-white border-primary-500'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <span>{type.icon}</span>
              <span className="text-sm font-medium">{type.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Brand Search */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Brand
        </label>
        <input
          type="text"
          placeholder="Search brand..."
          value={filters.brand}
          onChange={(e) => handleFilterChange('brand', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Price Range: ₹{filters.minPrice.toLocaleString()} - ₹{filters.maxPrice.toLocaleString()}
        </label>
        <div className="flex space-x-4">
          <div className="flex-1">
            <input
              type="range"
              min="0"
              max="5000000"
              step="50000"
              value={filters.minPrice}
              onChange={(e) => handleFilterChange('minPrice', Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <span className="text-xs text-gray-500">Min: ₹{filters.minPrice.toLocaleString()}</span>
          </div>
          <div className="flex-1">
            <input
              type="range"
              min="0"
              max="5000000"
              step="50000"
              value={filters.maxPrice}
              onChange={(e) => handleFilterChange('maxPrice', Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <span className="text-xs text-gray-500">Max: ₹{filters.maxPrice.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Mileage Range */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Mileage Range: {filters.minMileage.toLocaleString()} - {filters.maxMileage.toLocaleString()} km
        </label>
        <div className="flex space-x-4">
          <div className="flex-1">
            <input
              type="range"
              min="0"
              max="200000"
              step="5000"
              value={filters.minMileage}
              onChange={(e) => handleFilterChange('minMileage', Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <span className="text-xs text-gray-500">Min: {filters.minMileage.toLocaleString()} km</span>
          </div>
          <div className="flex-1">
            <input
              type="range"
              min="0"
              max="200000"
              step="5000"
              value={filters.maxMileage}
              onChange={(e) => handleFilterChange('maxMileage', Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <span className="text-xs text-gray-500">Max: {filters.maxMileage.toLocaleString()} km</span>
          </div>
        </div>
      </div>

      {/* Sort */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Sort By
        </label>
        <select
          value={filters.sort}
          onChange={(e) => handleFilterChange('sort', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default FilterBar;