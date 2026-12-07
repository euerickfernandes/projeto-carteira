import { getFinancialTransactionCategories } from "@/app/data-access/financialTransactionCategory";
import Box from "@/app/ui/Box";
import List from "@/app/ui/List";
import Text from "@/app/ui/Text";
import Link from "next/link";

export default async function CategoriesList() {
    const categories = await getFinancialTransactionCategories();

    return (
        <List>
            <li><Text weight="semiBold">{ categories.length } Categoria{ categories.length > 1 ? 's' : '' }</Text></li>

            {categories ? categories.map((category) =>(
                <li key={ category.id }>
                    <Link href="#">
                        <Box align="center" justify="between">
                            <h2><b>{ category.name }</b></h2>
                        </Box>
                    </Link>
                </li>
            )) : null}
        </List>
    )
}
