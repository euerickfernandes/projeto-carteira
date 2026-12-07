'use server'

import { createFinancialTransactionCategory } from "@/app/data-access/financialTransactionCategory";
import { getUserCount, getUsers } from "@/app/data-access/user";
import { randomInt } from "crypto";
import { revalidatePath } from "next/cache";

export async function createCategoryAction(previousState: any, formData: FormData){
    console.log('🔁 ACTION - CREATE CATEGORY');
    
    const name = formData.get('name') as string;

    const randomIndex = randomInt(0, await getUserCount());
    const user = (await getUsers())[randomIndex];

    await createFinancialTransactionCategory({
        name: name,
        user: { connect: user }
    });

    revalidatePath('/categorias');
    revalidatePath('/');

    return { success: true }
}