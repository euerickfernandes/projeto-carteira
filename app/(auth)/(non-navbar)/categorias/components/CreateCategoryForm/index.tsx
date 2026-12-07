'use client';

import Button from "@/app/ui/Button";
import Input from "@/app/ui/Form/Input";
import React, { useActionState, useState } from "react";
import { createCategoryAction } from "./action";
import BottomForm from "@/app/ui/BottomForm";

export default function CreateCategoryForm({ children }: { children: React.ReactNode }) {
  const [state, action, isPending] = useActionState(createCategoryAction, null);
  const [open, setOpen] = useState(false);

  function handleChange(){ setOpen(!open); }

  return (
    <BottomForm action={ action }>
      <Input 
        checked={ open }
        data-toggle
        fillWidth={ open }
        icon="add"
        id="toggleInput"
        label="Adicionar Categoria"
        onChange={ handleChange }
        type="checkbox"
      />

      { children }

      <Button 
        disabled={ isPending } 
        fitContent
        fillWidth
      >
        { isPending ? 'Salvando Categoria...' : 'Salvar Categoria' }
      </Button> 
    </BottomForm>
  )
}