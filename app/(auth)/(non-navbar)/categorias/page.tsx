import Inline from "@/app/ui/Flexbox/Inline";
import NavigationButton from "@/app/ui/NavigationButton";
import CreateCategoryForm from "./components/CreateCategoryForm";
import CategoriesList from "./components/CategoriesList";
import CategoryFormFields from "./components/CategoryFormFields";

export default function Page() {
    console.log('📃 PAGE - CATEGORIAS');

    return (
        <>
            <Inline align="center" gap="md">
                <NavigationButton href="/dashboard" />
                <h1>Categorias</h1>
            </Inline>

            <CategoriesList />
            
            <CreateCategoryForm>
                <CategoryFormFields />
            </CreateCategoryForm>
        </>
    );
}
