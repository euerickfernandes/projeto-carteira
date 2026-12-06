'use client';

import Button from "@/app/ui/Button";
import Inline from "@/app/ui/Flexbox/Inline";
import Input from "@/app/ui/Form/Input";
import Form from "@/app/ui/Form";
import Link from "next/link";

export default function LoginForm() {
    return (
        <Form action={ '/dashboard' }>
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

            <Inline>
                <Button fillWidth type="submit">Entrar</Button>

                <Link href="/cadastro">
                    <Button type="button" variant="secondary">Criar Conta</Button>
                </Link>
            </Inline>

            <a href="#">Esqueci minha senha</a>
        </Form>
    )
}
