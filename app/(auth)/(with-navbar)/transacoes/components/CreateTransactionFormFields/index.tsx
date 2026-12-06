import { getFinancialAccounts } from "@/app/data-access/financialAccount";
import { getFinancialTransactionCategories } from "@/app/data-access/financialTransactionCategory";
import TransactionFieldsController from "../TransactionFieldsController";
import { getToday } from "@/app/lib/date";

export default async function TransactionFormFields(){
    const [accounts, categories] = await Promise.all([
        getFinancialAccounts(),
        getFinancialTransactionCategories(),
    ]);

    const accountData = accounts.map(({ id, name }) => ({
        id,
        name
    }))

    const today = getToday();

    return (
        <TransactionFieldsController
            accounts={ accountData } 
            categories={ categories }
            today={ today }
        />
    );
}