import React from 'react';

interface OptionSelectorProps<T extends string> {
  label: string;
  options: T[];
  value: T;
  onChange: (value: T) => void;
}

export const OptionSelector = <T extends string>({ label, options, value, onChange }: OptionSelectorProps<T>) => {
  return (
    <div className="flex flex-col space-y-2">
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{label}</label>
      <div className="flex bg-gray-100 p-1 rounded-lg">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onChange(option)}
            className={`flex-1 text-sm py-1.5 px-3 rounded-md transition-all duration-200 ${
              value === option
                ? 'bg-white text-indigo-600 shadow-sm font-medium'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};
