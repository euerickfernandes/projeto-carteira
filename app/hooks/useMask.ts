'use client';

import { maskHelper, MaskType } from "../lib/mask";

type UseMaskProps = {
    mask?: MaskType;
    onChange?: React.ChangeEventHandler<HTMLInputElement>
};

export function useMask({ mask, onChange }: UseMaskProps){
    function handleChange(event: React.ChangeEvent<HTMLInputElement>){

        if(mask)
            maskHelper[mask](event);

        onChange?.(event);
    }

    return { onChange: mask ? handleChange : onChange };
}