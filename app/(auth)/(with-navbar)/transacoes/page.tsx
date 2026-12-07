import { numberToCurrency } from "@/app/lib/format";
import Inline from "@/app/ui/Flexbox/Inline";
import Input from "@/app/ui/Form/Input";
import CreateTransactionForm from "./components/CreateTransactionForm";
import TransactionFormFields from "./components/CreateTransactionFormFields";
import TransacionsList from "./components/TransactionsList";

export default function Page() {
    console.log('📃 PAGE - TRANSACOES');
    
    return (
        <>
            <h1>Transações</h1>

            <TransacionsList />

            <CreateTransactionForm>
                <TransactionFormFields />
            </CreateTransactionForm>
        </>
    );
}
