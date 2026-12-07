import { getFinancialTransactionCategory } from "@/app/data-access/financialTransactionCategory";
import Input from "@/app/ui/Form/Input";

export default async function CategoryFormFields({ id }: { id?: string }){
    const category = id ? await getFinancialTransactionCategory(id) : null;

    return (
        <>
            { id ? 
                <input name="id" type="hidden" defaultValue={ id }/>  
            : null }
    
            <Input
                autoComplete="off"
                defaultValue={ id ? category?.name : '' }
                id="name"
                label="Nome"
                maxLength={ 50 } 
                name="name"
                placeholder="Ex: Assinaturas, Alimentação"
                required
                type="text" 
            />
        </>
    );
}