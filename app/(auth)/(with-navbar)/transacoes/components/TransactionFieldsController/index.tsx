"use client";

import Inline from "@/app/ui/Flexbox/Inline";
import Input from "@/app/ui/Form/Input";
import { FinancialAccount, FinancialTransaction, FinancialTransactionCategory, TransactionType } from "@prisma/client";
import { useState } from "react";
import ExpenseFormFields from "../ExpenseFormFields";
import IncomeFormFields from "../IncomeFormFields";
import TransferFormFields from "../TransferFormFields";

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
    const [type, setType] = useState<TransactionType>("EXPENSE");

    const [mode, setMode] = useState<TransactionMode>("SINGLE");

    function handleTypeChange(newType: TransactionType){
        setType(newType);

        if(newType === "INCOME" && mode === "INSTALLMENT")
            setMode("SINGLE");
        
    }
    
    return (
        <>
            <Inline wrap>
                <Input
                    checked={type === "EXPENSE"}
                    icon="add"
                    id="expense"
                    label="Despesa"
                    name="type"
                    onChange={()=>handleTypeChange("EXPENSE")}
                    type="radio"
                />

                <Input
                    checked={type === "INCOME"}
                    icon="add"
                    id="income"
                    label="Receita"
                    name="type"
                    onChange={()=>handleTypeChange("INCOME")}
                    type="radio"
                />

                <Input
                    checked={type === "TRANSFER"}
                    icon="add"
                    id="transfer"
                    label="Transferência"
                    name="type"
                    onChange={()=>handleTypeChange("TRANSFER")}
                    type="radio"
                />
            </Inline>

            {type !== "TRANSFER" ? 
                <Inline>
                    <Input
                        checked={mode === "SINGLE"}
                        id="single"
                        label="Avulsa"
                        name="mode"
                        onChange={ ()=>{ setMode("SINGLE") } }
                        type="radio"
                    />

                    <Input
                        checked={mode === "FIXED"}
                        id="fixed"
                        label="Fixa"
                        name="mode"
                        onChange={ ()=>{ setMode("FIXED") } }
                        type="radio"
                    />

                    {type !== "INCOME" ? 
                        <Input
                            checked={mode === "INSTALLMENT"}
                            id="installment"
                            label="Parcela"
                            name="mode"
                            onChange={ ()=>{ setMode("INSTALLMENT") } }
                            type="radio"
                        /> : null
                    }
                </Inline> : null
            }

            {type === "EXPENSE" ? 
                <ExpenseFormFields 
                    mode={ mode }
                    accounts={ accounts }
                    categories={ categories }
                    today={ today }
                /> : null
            }

            {type === "INCOME" ? 
                <IncomeFormFields 
                    mode={ mode }
                    accounts={ accounts }
                    categories={ categories }
                    today={ today }
                /> : null
            }

            {type === "TRANSFER" ? 
                <TransferFormFields 
                    accounts={ accounts }
                    today={ today }
                /> : null
            }
        </>
    );
};