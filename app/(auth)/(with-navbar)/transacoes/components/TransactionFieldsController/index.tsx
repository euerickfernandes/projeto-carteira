"use client";

import Inline from "@/app/ui/Flexbox/Inline";
import Input from "@/app/ui/Form/Input";
import { FinancialAccount, FinancialTransaction, FinancialTransactionCategory, TransactionType } from "@prisma/client";
import { useState } from "react";
import CreateExpenseFormFields from "../CreateExpenseFormFields";
import CreateIncomeFormFields from "../CreateIncomeFormFields";
import CreateTransferFormFields from "../CreateTransferFormFields";

export type TransactionFieldsControllerProps = {
    accounts: Pick<FinancialAccount, "id" | "name">[];
    categories: FinancialTransactionCategory[];
    today: string;
};

export type TransactionMode = "SINGLE" | "FIXED" | "INSTALLMENT";

export default function TransactionFieldsController({
    accounts,
    categories,
    today,
}: TransactionFieldsControllerProps){
    const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);

    const [mode, setMode] = useState<TransactionMode>("SINGLE");

    function handleTypeChange(newType: TransactionType){
        setType(newType);

        if(newType === TransactionType.INCOME && mode === "INSTALLMENT")
            setMode("SINGLE");
        
    }
    
    return (
        <>
            <Inline wrap>
                <Input
                    checked={type === TransactionType.EXPENSE}
                    icon="add"
                    id="expense"
                    label="Despesa"
                    name="type"
                    onChange={()=>handleTypeChange(TransactionType.EXPENSE)}
                    type="radio"
                    value={ TransactionType.EXPENSE }
                />

                <Input
                    checked={type === TransactionType.INCOME}
                    icon="add"
                    id="income"
                    label="Receita"
                    name="type"
                    onChange={()=>handleTypeChange(TransactionType.INCOME)}
                    type="radio"
                    value={ TransactionType.INCOME }
                />

                <Input
                    checked={type === TransactionType.TRANSFER}
                    icon="add"
                    id="transfer"
                    label="Transferência"
                    name="type"
                    onChange={()=>handleTypeChange(TransactionType.TRANSFER)}
                    type="radio"
                    value={ TransactionType.TRANSFER }
                />
            </Inline>

            {type !== TransactionType.TRANSFER ? 
                <Inline>
                    <Input
                        checked={mode === "SINGLE"}
                        id="single"
                        label="Avulsa"
                        name="mode"
                        onChange={ ()=>{ setMode("SINGLE") } }
                        type="radio"
                        value="SINGLE"
                    />

                    <Input
                        checked={mode === "FIXED"}
                        id="fixed"
                        label="Fixa"
                        name="mode"
                        onChange={ ()=>{ setMode("FIXED") } }
                        type="radio"
                        value="FIXED"
                    />

                    {type !== "INCOME" ? 
                        <Input
                            checked={mode === "INSTALLMENT"}
                            id="installment"
                            label="Parcela"
                            name="mode"
                            onChange={ ()=>{ setMode("INSTALLMENT") } }
                            type="radio"
                            value="INSTALLMENT"
                        /> : null
                    }
                </Inline> : null
            }

            {type === TransactionType.EXPENSE ? 
                <CreateExpenseFormFields 
                    mode={ mode }
                    accounts={ accounts }
                    categories={ categories }
                    today={ today }
                /> : null
            }

            {type === TransactionType.INCOME ? 
                <CreateIncomeFormFields 
                    mode={ mode }
                    accounts={ accounts }
                    categories={ categories }
                    today={ today }
                /> : null
            }

            {type === TransactionType.TRANSFER ? 
                <CreateTransferFormFields 
                    accounts={ accounts }
                    today={ today }
                /> : null
            }
        </>
    );
};