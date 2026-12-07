import Inline from "@/app/ui/Flexbox/Inline";
import Input from "@/app/ui/Form/Input";
import Select from "@/app/ui/Select";
import { TransactionFieldsControllerProps, TransactionMode } from "../TransactionFieldsController";
import { getFinancialTransaction } from "@/app/data-access/financialTransaction";
import { numberToCurrency } from "@/app/lib/format";
import { Decimal } from ".prisma/client/runtime/library";

type CreateIncomeFormFieldsProps = TransactionFieldsControllerProps & { 
    mode: TransactionMode;
};

export default function CreateIncomeFormFields({
    accounts,
    categories,
    mode,
    today
}: CreateIncomeFormFieldsProps){
    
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
                id="category"
                label="Categoria"
                name="category"
                required
            >
                {categories.map(category => (
                    <option
                        key={ category.id }
                        value={ category.id }
                    >
                        { category.name }
                    </option>
                ))}
            </Select>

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

            <Inline>
                <Input
                    defaultChecked
                    icon="pending"
                    id="pending"
                    label="Pendente"
                    name="status"
                    type="radio"
                    value="pending"
                />

                <Input
                    icon="check"
                    id="paid"
                    label="Pago"
                    name="status"
                    type="radio"
                    value="paid"
                />
            </Inline>
        </>
    )
}