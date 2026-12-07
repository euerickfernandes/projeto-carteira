import Inline from "@/app/ui/Flexbox/Inline";
import Input from "@/app/ui/Form/Input";
import Select from "@/app/ui/Select";
import { TransactionFieldsControllerProps, TransactionMode } from "../TransactionFieldsController";
import { getFinancialTransaction } from "@/app/data-access/financialTransaction";
import { numberToCurrency } from "@/app/lib/format";
import { Decimal } from ".prisma/client/runtime/library";

type CreateTransferFormFieldsProps = Omit<TransactionFieldsControllerProps, "categories"> & { 
    id?: string;
};

export default function CreateTransferFormFields({
    accounts,
    today
}: CreateTransferFormFieldsProps){
    
    return(
        <>
            <Input
                defaultValue="R$ 0,00"
                id="amount"
                inputMode="numeric"
                label="Valor"
                name="amount"
                required
                type="text"
                variant="currency"
            />

            <Inline>
                <Select
                    id="account"
                    label="Conta"
                    name="account"
                    required
                >
                    {accounts.map(account => (
                        <option
                            key={ account.id } 
                            value={ account.id }
                        >
                            { account.name }
                        </option>
                    ))}
                </Select>

                <Select
                    id="account"
                    label="Conta"
                    name="account"
                    required
                >
                    {accounts.map(account => (
                        <option
                            key={ account.id } 
                            value={ account.id }
                        >
                            { account.name }
                        </option>
                    ))}
                </Select>
            </Inline>

            <Input 
                autoComplete="off"
                id="description"
                label="Descrição"
                maxLength={ 50 } 
                name="description"
                placeholder="Ex: Lanche"
                required
                type="text" 
            />
        </>
    )
}