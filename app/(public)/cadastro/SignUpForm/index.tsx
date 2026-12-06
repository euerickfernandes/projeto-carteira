'use client';

import Button from "@/app/ui/Button";
import Inline from "@/app/ui/Flexbox/Inline";
import Input from "@/app/ui/Form/Input";
import Form from "@/app/ui/Form";
import Link from "next/link";
import { useActionState } from "react";
import { createUserAction } from "./action";

export default function SignUpForm() {
    const [state, action, isPending] = useActionState(createUserAction, null);

    return (
        <Form action={ action }>
            <Inline>
                <Input
                    autoComplete="true"
                    id="firstname"
                    label="Nome"
                    maxLength={ 100 }
                    name="firstname"
                    required
                    type="text"
                />


                <Input
                    autoComplete="true"
                    id="lastname"
                    label="Sobrenome"
                    maxLength={ 100 }
                    name="lastname"
                    required
                    type="text"
                />
            </Inline>

            <Input
                autoComplete="true"
                id="email"
                label="E-mail"
                maxLength={ 100 }
                minLength={ 5 }
                name="email"
                required
                type="email"
            />

            <Input
                id="password"
                label="Senha"
                maxLength={ 50 }
                minLength={ 8 }
                name="password"
                required
                type="password"
            />

            <Input
                id="confirmPassword"
                label="Confirmar Senha"
                maxLength={ 50 }
                minLength={ 8 }
                name="confirmPassword"
                required
                type="password"
            />

            <Inline>
                <Button 
                    disabled={ isPending }
                    fillWidth 
                    type="submit"
                >
                    { isPending ? 'Criando Conta...' : 'Criar Conta' }
                </Button>

                <Link href="/login">
                    <Button type="button" variant="secondary">Voltar</Button>
                </Link>
            </Inline>
        </Form>
    )
}
