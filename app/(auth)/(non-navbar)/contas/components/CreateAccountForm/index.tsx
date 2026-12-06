'use client';

import Button from "@/app/ui/Button";
import Input from "@/app/ui/Form/Input";
import React, { useActionState, useState } from "react";
import { createAccountAction } from "./action";
import BottomForm from "@/app/ui/BottomForm";

export default function CreateAccountForm({ children }: { children: React.ReactNode }) {
  const [state, action, isPending] = useActionState(createAccountAction, null);
  const [open, setOpen] = useState(false);

  function handleChange(){ setOpen(!open); console.log('cliente') }

  return (
    <BottomForm action={ action }>
      <Input 
        checked={ open }
        data-toggle
        fillWidth={ open }
        icon="add"
        id="toggleInput"
        label="Adicionar Conta"
        onChange={ handleChange }
        type="checkbox"
      />

      { children }

      <Button 
        disabled={ isPending } 
        fitContent
        fillWidth
      >
        { isPending ? 'Salvando Conta...' : 'Salvar Conta' }
      </Button> 
    </BottomForm>
  )
}