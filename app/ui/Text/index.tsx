import styles from './Text.module.css';
import { JSX } from 'react';

type TextProps = {
    align?: 'center' | 'left' | 'right'
    as?: keyof JSX.IntrinsicElements
    children: React.ReactNode
    className?: string 
    size?: 'sm' | 'df' | 'md' | 'lg'
    weight?: 'regular' | 'medium' | 'semiBold'
}

export default function Text({
    align = 'left',
    as: Component = 'p',
    children,
    className,
    size = 'df',
    weight = 'regular',
}: TextProps){
    const textClassName = `
        ${ className ? styles.className : '' }
        ${styles[align]}
        ${styles[size]}
        ${styles[weight]}
    `;
    
    return <Component className={ textClassName }>{ children }</Component>
}