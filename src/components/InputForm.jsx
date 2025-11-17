import { forwardRef } from "react";
import { useId } from "react";

const Input = forwardRef(
  ({ label, type = "text", className = "", ...props }, ref) => {
    const id = useId();
    return (
      <div className="mb-4">
        {label && (
          <label
            className="inline-block mb-1 text-sm font-medium text-gray-300"
            htmlFor={id}
          >
            {label}
          </label>
        )}
        <input
          type={type}
          className={`w-full px-4 py-2 rounded-lg bg-white bg-opacity-10 backdrop-blur-sm text-white placeholder-gray-400 border border-white border-opacity-20 focus:border-purple-400 focus:outline-none transition-all duration-200 ${className}`}
          {...props}
          id={id}
          ref={ref}
        />
      </div>
    );
  }
);

export default Input;
