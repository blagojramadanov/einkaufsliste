import { ShoppingList } from "@/components/shopping-list";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/30 p-4">
      <ShoppingList />
      <Toaster />
    </div>
  );
}

export default App;
