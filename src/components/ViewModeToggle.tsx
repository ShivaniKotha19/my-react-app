import React from 'react';
import { Button } from "./ui/button";
import { Grid3x3, List } from 'lucide-react';

interface ViewModeToggleProps {
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
}

export function ViewModeToggle({ viewMode, onViewModeChange }: ViewModeToggleProps) {
  return (
    <div className="flex bg-gray-100 rounded-lg p-1">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onViewModeChange('grid')}
        className={`px-3 py-1.5 transition-all duration-200 ${
          viewMode === 'grid' 
            ? 'bg-blue-600 text-white hover:bg-blue-700' 
            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
        }`}
        style={{
          backgroundColor: viewMode === 'grid' ? '#2563eb' : 'transparent',
          color: viewMode === 'grid' ? 'white' : '#4b5563'
        }}
      >
        <Grid3x3 
          className="w-4 h-4 mr-1" 
          style={{ color: viewMode === 'grid' ? 'white' : '#4b5563' }}
        />
        Grid
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onViewModeChange('list')}
        className={`px-3 py-1.5 transition-all duration-200 ${
          viewMode === 'list' 
            ? 'bg-blue-600 text-white hover:bg-blue-700' 
            : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
        }`}
        style={{
          backgroundColor: viewMode === 'list' ? '#2563eb' : 'transparent',
          color: viewMode === 'list' ? 'white' : '#4b5563'
        }}
      >
        <List 
          className="w-4 h-4 mr-1" 
          style={{ color: viewMode === 'list' ? 'white' : '#4b5563' }}
        />
        List
      </Button>
    </div>
  );
}