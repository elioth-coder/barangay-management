import { LabelHTMLAttributes } from 'react';

export default function InputLabel({
    value,
    className = '',
    children,
    ...props
}: LabelHTMLAttributes<HTMLLabelElement> & { value?: string }) {
    return (
        <label
            {...props}
            className={
                `block text-sm font-medium dark:text-zinc-300 text-gray-700 ` +
                className
            }
        >
            {value ? value : children}
        </label>
    );
}
