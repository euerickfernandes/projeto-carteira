'use client';

import { numberToCurrency, stringToNumber } from "./format";

export function currencyMask(event: React.FormEvent<HTMLInputElement>){
    const input = event.currentTarget;
    input.inputMode = 'numeric';
    input.maxLength = 20;
    input.type = 'text';

    const value = input.value;
    const numberValue = stringToNumber(value);
    const currencyValue =  numberToCurrency(numberValue);

    input.value = currencyValue;
}

export type MaskType = 'currency'

export const maskHelper = {
    currency: currencyMask
}