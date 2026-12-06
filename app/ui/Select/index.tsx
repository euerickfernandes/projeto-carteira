import styles from './Select.module.css';

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
    children: React.ReactNode,
    label?: string
}

export default function Select({
    children,
    label,
    ...rest 
}: SelectProps) {
    return (
        <label className={ styles.label }>
            { label }

            <select className={ styles.select } { ...rest }>
                { children }
            </select>
        </label>
    )
}
