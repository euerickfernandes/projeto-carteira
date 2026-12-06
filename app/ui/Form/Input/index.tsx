'use client';

import { MaskType } from "@/app/lib/mask";
import styles from './Input.module.css';
import { useMask } from "@/app/hooks/useMask";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
    fillWidth?: boolean
    fitContent?: true
    icon?: 'add' | 'check' | 'pending' 
    label?: string
    mask?: MaskType
    variant?: 'currency' | 'select'
};

export default function Input({ 
    fillWidth,
    fitContent,
    icon,
    label, 
    mask, 
    onChange, 
    variant, 
    ...props 
}: InputProps){
    const maskProps = useMask({ 
        mask: variant === 'currency' ? 'currency' : mask, 
        onChange
    });

    const labelClassName = `
        ${styles.label}
        ${fillWidth ? styles.fillWidth : ''} 
        ${fitContent ? styles.fitContent : ''} 
        ${icon ? styles.icon : ''} 
        ${icon ? styles[icon] : ''} 
    `;

    const inputClassName = `
        ${styles.input}
        ${ variant ? styles[variant] : '' }
    `;

    return (
        <label className={ labelClassName } htmlFor={ props.id }>
            { label }

            <input 
                className={ inputClassName }
                { ...maskProps }
                { ...props }
            />
        </label>
    );
}