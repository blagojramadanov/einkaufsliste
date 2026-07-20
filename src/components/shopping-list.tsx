import { useState } from "react";
import { Plus, ShoppingCart, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLocalStorage } from "@/hooks/use-local-storage";

type Item = {
  id: string;
  name: string;
  quantity: number;
  bought: boolean;
};

export function ShoppingList() {
  const [items, setItems] = useLocalStorage<Item[]>("shopping-list", []);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState(1);

  const doneCount = items.filter((item) => item.bought).length;

  function addItem() {
    const trimmed = name.trim();

    if (!trimmed) return;

    const alreadyExists = items.some(
      (item) => item.name.toLowerCase() === trimmed.toLowerCase()
    );

    if (alreadyExists) {
      toast.error(`${trimmed} steht schon auf der Liste.`);
      return;
    }

    setItems([
      { id: crypto.randomUUID(), name: trimmed, quantity, bought: false },
      ...items,
    ]);
    setName("");
    setQuantity(1);
  }

  function toggleItem(id: string) {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, bought: !item.bought } : item
      )
    );
  }

  function removeItem(id: string) {
    const removed = items.find((item) => item.id === id);
    setItems(items.filter((item) => item.id !== id));
    if (removed) toast(`${removed.name} entfernt.`);
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShoppingCart className="size-5 text-primary" />
          <CardTitle className="text-xl">Einkaufsliste</CardTitle>
        </div>
        {items.length > 0 && (
          <CardDescription>
            <Badge variant="secondary">
              {doneCount}/{items.length}
            </Badge>
          </CardDescription>
        )}
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <form
          className="flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            addItem();
          }}
        >
          <Input
            placeholder="Was brauchst du?"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <Input
            type="number"
            min={1}
            className="w-16"
            aria-label="Menge"
            value={quantity}
            onChange={(event) =>
              setQuantity(Math.max(1, Number(event.target.value)))
            }
          />
          <Button type="submit" size="icon" aria-label="Hinzufügen" disabled={!name.trim()}>
            <Plus />
          </Button>
        </form>

        {items.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-10 text-center text-muted-foreground">
            <ShoppingCart className="size-8" />
            <p className="text-sm">Noch nichts auf der Liste.</p>
          </div>
        ) : (
          <ScrollArea className="max-h-80">
            <div className="flex flex-col gap-1">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-muted/50"
                >
                  <Checkbox
                    checked={item.bought}
                    onCheckedChange={() => toggleItem(item.id)}
                  />
                  <div className="flex flex-1 items-center gap-2">
                    <span
                      className={
                        item.bought
                          ? "text-muted-foreground line-through"
                          : ""
                      }
                    >
                      {item.name}
                    </span>
                    <Badge variant="secondary">{item.quantity}x</Badge>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`${item.name} löschen`}
                    onClick={() => removeItem(item.id)}
                  >
                    <Trash2 />
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
