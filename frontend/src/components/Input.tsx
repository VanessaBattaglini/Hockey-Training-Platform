/**
 * Input Component
 * Componente de entrada de datos reutilizable
 */

import React, { useState } from 'react';
import './Input.css';

interface InputProps {
  label?: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
  value?: string | number;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  onFocus?: () => void;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  success?: string;
  warning?: string;
  helper?: string;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  prefixIcon?: React.ReactNode;
  suffixIcon?: React.ReactNode;
  className?: string;
  name?: string;
  autoComplete?: string;
  maxLength?: number;
  minLength?: number;
  pattern?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  type = 'text',
  value = '',
  onChange,
  onBlur,
  onFocus,
  disabled = false,
  required = false,
  error,
  success,
  warning,
  helper,
  size = 'md',
  fullWidth = true,
  prefixIcon,
  suffixIcon,
  className = '',
  name,
  autoComplete,
  maxLength,
  minLength,
  pattern,
}) => {
  // Determine the state class (error takes priority, then warning, then success)
  let stateClass = '';
  if (error) stateClass = 'input-error';
  else if (warning) stateClass = 'input-warning';
  else if (success) stateClass = 'input-success';

  const handleFocus = () => {
    onFocus?.();
  };

  const handleBlur = () => {
    onBlur?.();
  };

  return (
    <div className={`input-group ${fullWidth ? 'input-full-width' : ''}`}>
      {label && (
        <label className={`input-label ${required ? 'required' : ''}`}>
          {label}
        </label>
      )}

      <div className="input-wrapper">
        {prefixIcon && <div className="input-icon prefix">{prefixIcon}</div>}

        <input
          type={type}
          className={`input input-${size} input-${type} ${stateClass} ${
            prefixIcon ? 'has-prefix' : ''
          } ${suffixIcon ? 'has-suffix' : ''} ${className}`}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          disabled={disabled}
          required={required}
          name={name}
          autoComplete={autoComplete}
          maxLength={maxLength}
          minLength={minLength}
          pattern={pattern}
        />

        {suffixIcon && <div className="input-icon suffix">{suffixIcon}</div>}
      </div>

      {(error || success || warning || helper) && (
        <div
          className={`input-helper ${error ? 'error' : success ? 'success' : warning ? 'warning' : ''}`}
        >
          {error || success || warning || helper}
        </div>
      )}
    </div>
  );
};

export default Input;
