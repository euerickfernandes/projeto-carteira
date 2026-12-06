import { Decimal } from ".prisma/client/runtime/library";
import { getCreditCard } from "@/app/data-access/creditCard";
import { numberToCurrency } from "@/app/lib/format";
import Inline from "@/app/ui/Flexbox/Inline";
import Input from "@/app/ui/Form/Input";

export default async function CreditCardFormFields({ id }: { id?: string }){
    const creditCard = id ? await getCreditCard(id) : null;

    return (
        <>
            { id ? 
                <input name="id" type="hidden" defaultValue={ id }/>  
            : null }

            <Input 
                defaultValue={ id ? numberToCurrency(creditCard?.limit as Decimal) : "R$ 0,00" } 
                id="limit"
                inputMode="numeric"
                label="Limite"
                name="limit"
                required
                type="text" 
                variant="currency"
            />

            <Inline align="end">
                <Input 
                    autoComplete="off"
                    defaultValue={ id ? creditCard?.closesAt as number : "" } 
                    id="closesAt"
                    inputMode="numeric"
                    label="Melhor dia de compra"
                    max={ 31 } 
                    min={ 1 } 
                    name="closesAt"
                    placeholder="Ex: 10"
                    required
                    type="number" 
                />

                <Input 
                    autoComplete="off"
                    defaultValue={ id ? creditCard?.expiresAt as number : "" } 
                    id="expiresAt"
                    inputMode="numeric"
                    label="Vencimento"
                    max={ 31 } 
                    min={ 1 } 
                    name="expiresAt"
                    placeholder="Ex: 20"
                    required
                    type="number" 
                />
            </Inline>


            <Input 
                autoComplete="off"
                defaultValue={ id ? creditCard?.name : "" } 
                id="name"
                label="Nome"
                maxLength={ 50 } 
                name="name"
                placeholder="Ex: Banco do Brasil"
                required
                type="text" 
            />
        </>
    );
}