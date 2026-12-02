import React from 'react';

interface CircularColorPickerProps {
  value: string;
  onChange: (value: string) => void;
  ariaLabel?: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES: Record<NonNullable<CircularColorPickerProps['size']>, string> = {
  sm: 'h-6 w-6',
  md: 'h-8 w-8',
  lg: 'h-10 w-10',
};

/**
 * Circular color swatch trigger wrapping a native color input without browser box borders.
 */
export function CircularColorPicker({
  value,
  onChange,
  ariaLabel = 'Choose color',
  size = 'md',
}: CircularColorPickerProps) {
  return (
    <label
      className={`group relative inline-flex ${SIZE_CLASSES[size]} shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(15,23,42,0.22),0_3px_10px_rgba(0,0,0,0.28)] transition-transform duration-150 hover:scale-110 focus-within:ring-2 focus-within:ring-sky-400 focus-within:ring-offset-2 focus-within:ring-offset-transparent`}
      title={value}
    >
      <span
        className="h-full w-full rounded-full"
        style={{ backgroundColor: value }}
        aria-hidden="true"
      />
      <input
        type="color"
        value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : '#0ea5e9'}
        onChange={(e) => onChange(e.target.value)}
        aria-label={ariaLabel}
        className="absolute inset-0 h-full w-full cursor-pointer rounded-full opacity-0"
      />
    </label>
  );
}
