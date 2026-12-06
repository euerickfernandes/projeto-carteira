'use client';

import Button from "@/app/ui/Button";
import Input from "@/app/ui/Form/Input";
import React, { useActionState, useState } from "react";
import { createCreditCardAction } from "./action";
import BottomForm from "@/app/ui/BottomForm";

export default function CreateCreditCardForm({ children }: { children: React.ReactNode }) {
  const [state, action, isPending] = useActionState(createCreditCardAction, null);
  const [open, setOpen] = useState(false);

  function handleChange(){ setOpen(!open) }

  return (
    <BottomForm action={ action }>
      <Input 
        checked={ open }
        data-toggle
        fillWidth={ open }
        icon="add"
        id="toggleInput"
        label="Novo Cartão"
        onChange={ handleChange }
        type="checkbox"
      />

      { children }

      <Button 
        disabled={ isPending } 
        fitContent
      >
        { isPending ? 'Salvando Cartão...' : 'Salvar Cartão' }
      </Button>
    </BottomForm>
  )
}