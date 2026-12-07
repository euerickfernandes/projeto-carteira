import Inline from "@/app/ui/Flexbox/Inline";
import Input from "@/app/ui/Form/Input";
import Select from "@/app/ui/Select";
import { TransactionFieldsControllerProps, TransactionMode } from "../TransactionFieldsController";

type CreateExpenseFormFieldsProps = TransactionFieldsControllerProps & { 
    mode: TransactionMode;
};

export default function CreateExpenseFormFields({
    accounts,
    categories,
    mode,
    today
}: CreateExpenseFormFieldsProps){
    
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
            </Inline>

            <Inline>
                {mode === "SINGLE" ?
                    <Input 
                        defaultValue={ today } 
                        id="date"
                        label="Data"
                        name="date"
                        required
                        type="date"
                    /> : null
                }

                {mode === "FIXED" || mode === "INSTALLMENT" ?
                    <Input 
                        defaultValue={ today } 
                        id="startsAt"
                        label="Começa em"
                        name="startsAt"
                        required
                        type="date"
                    /> : null
                }

                {mode === "INSTALLMENT" ?
                    <Input 
                        defaultValue={ today } 
                        id="installments"
                        label="Parcelas"
                        max={100}
                        min={2}
                        name="installments"
                        required
                        type="number"
                    /> : null
                }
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