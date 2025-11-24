"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import * as Dialog from "@radix-ui/react-dialog";
import { MessageSquare, X } from "lucide-react";
import { useState } from "react";

const feedbackData = [
  {
    id: 1,
    customer: "Alice Johnson",
    rating: 5,
    message: "¡Excelente calidad del producto y envío rápido!",
    date: "2024-01-15",
  },
  {
    id: 2,
    customer: "Bob Williams",
    rating: 4,
    message: "Buen producto, pero el embalaje podría ser mejor..",
    date: "2024-01-14",
  },
  {
    id: 3,
    customer: "Carol Davis",
    rating: 5,
    message: "¡Excelente servicio al cliente y gran relación calidad-precio!",
    date: "2024-01-13",
  },
];

export function CustomerFeedbackDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Card className="bg-indigo-50 border border-indigo-200 p-6 cursor-pointer hover:bg-indigo-100 transition-colors">
          <div className="flex items-center gap-3">
            <MessageSquare className="w-6 h-6 text-indigo-600" />
            <div>
              <h3 className="font-semibold text-indigo-900">
                Comentarios de los clientes
              </h3>
              <p className="text-sm text-indigo-700">
                Ver opiniones y valoraciones recientes de clientes
              </p>
            </div>
          </div>
        </Card>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50" />
        <Dialog.Content className="fixed left-1/2 top-1/2 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-lg p-6 border border-border">
          <div className="flex justify-between items-center mb-4">
            <Dialog.Title className="text-2xl font-bold text-foreground">
              Comentarios de los clientes
            </Dialog.Title>
            <Dialog.Close asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <X className="w-4 h-4" />
              </Button>
            </Dialog.Close>
          </div>

          <div className="space-y-4 max-h-96 overflow-y-auto">
            {feedbackData.map((feedback) => (
              <div
                key={feedback.id}
                className="p-4 bg-slate-50 rounded-lg border border-border"
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-foreground">
                    {feedback.customer}
                  </h4>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`text-lg ${
                          i < feedback.rating
                            ? "text-amber-400"
                            : "text-gray-300"
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-foreground mb-2">
                  {feedback.message}
                </p>
                <p className="text-xs text-muted-foreground">{feedback.date}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-end gap-2">
            <Dialog.Close asChild>
              <Button variant="outline">Cerrar</Button>
            </Dialog.Close>
            <Button className="bg-indigo-600 text-white hover:bg-indigo-700">
              Ver todos los comentarios
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
