'use server'

import { createFinancialTransaction } from "@/app/data-access/financialTransaction";
import { stringToNumber } from "@/app/lib/format";
import { TransactionType } from "@prisma/client";
import { revalidatePath } from "next/cache";

export async function createTransactionAction(previousState: any, formData: FormData){
    console.log('🔄️ ACTION - CREATE TRANSACTION CARD');

    const type = formData.get('type') as TransactionType;
    const mode = formData.get('mode') as string;
    console.log(type, mode);
    
    if(mode !== "SINGLE")
        return { success: true };
    
    const amount = formData.get('amount') as string;
    const date = formData.get('date') as string;
    const description = formData.get('description') as string;
    
    console.log(amount, date, description);
    
    if(type === "TRANSFER")
        return { success: true };
        
    const accountId = formData.get('account') as string;
    const categoryId = formData.get('category') as string;
    const status = formData.get('status') as string;

    console.log(accountId, categoryId, status);

    await createFinancialTransaction({
        amount: stringToNumber(amount),
        category: { connect: { id: categoryId } },
        date: new Date(date),
        description,
        paidAt: status === 'paid' ? new Date(date) : null,  
        sourceAccount : { connect: { id: accountId } },
        type
    });

    revalidatePath('/transacoes');

    return { success: true };
}