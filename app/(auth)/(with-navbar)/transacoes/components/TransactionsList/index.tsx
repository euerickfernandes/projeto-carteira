import { getCreditCards } from "@/app/data-access/creditCard";
import { getFinancialTransactions } from "@/app/data-access/financialTransaction";
import { numberToCurrency } from "@/app/lib/format";
import Box from "@/app/ui/Box";
import Inline from "@/app/ui/Flexbox/Inline";
import Stack from "@/app/ui/Flexbox/Stack";
import List from "@/app/ui/List";
import ProgressBar from "@/app/ui/ProgressBar";
import Text from "@/app/ui/Text";
import Link from "next/link";

export default async function TransacionsList() {
    const creditCards = await getCreditCards();
    const transactions = await getFinancialTransactions();

    return (
        <List>
            {transactions ? transactions.map((transaction) =>(
                <li key={ transaction.id }>
                    <Link href={`/transacoes/${transaction.id}`}>
                        <Box justify="between" lightBackground>
                            <Inline align="start" gap="md">
                                <Text size="sm">{ transaction.type }</Text>

                                <Stack>
                                    <Text size="sm">{ transaction.description }</Text>
                                    <Text size="sm" weight="semiBold">{ transaction.category.name }</Text>
                                </Stack>
                            </Inline>

                            <Stack align="end">
                                <Inline>
                                    <Text size="sm">{ transaction.paidAt?.toString() }</Text>
                                    <Text size="sm">{ numberToCurrency(transaction.amount) }</Text>
                                </Inline>

                                <Text size="sm" weight="semiBold">{ transaction.sourceAccount?.name }</Text>
                            </Stack>
                            
                            {/* <ProgressBar 
                                max={ Number(creditCard.limit) }
                                value={ Number(creditCard.limit) / 2 }
                            /> */}

                            {/* <Inline justify="between">
                                <p>{ numberToCurrency(creditCard.initialAmount) }</p>
                                <p>{ numberToCurrency(creditCard.limit || 0) }</p>
                            </Inline> */}
                        </Box>
                    </Link>
                </li>
            )) : null}
        </List>
    )
}
