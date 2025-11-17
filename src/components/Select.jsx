import { useId } from "react";
import React from "react";

function SelectComponent({ options, label, className = "", ...props }, ref) {
  const Id = useId();
  return (
    <div className="mb-4">
      {label && (
        <label
          htmlFor={Id}
          className="inline-block mb-1 text-sm font-medium text-gray-300"
        >
          {label}
        </label>
      )}
      <select
        id={Id}
        {...props}
        ref={ref}
        className={`w-full px-4 py-2 rounded-lg bg-white bg-opacity-10 backdrop-blur-sm text-white border border-white border-opacity-20 focus:border-purple-400 focus:outline-none transition-all duration-200 ${className}`}
      >
        {options?.map((option) => (
          <option
            key={option}
            value={option}
            className="bg-gray-800 text-white"
          >
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export default React.forwardRef(SelectComponent);
