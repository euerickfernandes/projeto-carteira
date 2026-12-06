import Inline from "@/app/ui/Flexbox/Inline";
import NavigationButton from "@/app/ui/NavigationButton";
import CreateTransactionForm from "./components/CreateTransactionForm";
import TransacionsList from "./components/TransactionsList";
import TransactionsFilters from "./components/TransactionsFilters";
import TransactionFormFields from "./components/CreateTransactionFormFields";

export default function Page() {
    console.log('📃 PAGE - CARTÕES');

    return (
        <>
            <Inline align="center" gap="md">
                <NavigationButton href="/dashboard" />
                <h1>Cartões de Crédito</h1>
            </Inline>

            <TransactionsFilters />
            <TransacionsList />

            <CreateTransactionForm>
                <TransactionFormFields />
            </CreateTransactionForm>
        </>
    );
}
