"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";


export function ChristmasBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
  const timer = window.setTimeout(() => {
    setOpen(true);
  }, 500);

  return () => window.clearTimeout(timer);
}, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="
          w-[calc(100%-2rem)]
          max-w-[900px]
          gap-0
          overflow-hidden
          rounded-2xl
          border-0
          bg-transparent
          p-0
          shadow-2xl
          sm:max-w-[900px]
        "
      >
        <DialogTitle className="sr-only">
          Feliz Navidad de parte de Soko DB
        </DialogTitle>

        <DialogDescription className="sr-only">
          Felicitación navideña de Soko DB para
          nuestros clientes y colaboradores.
        </DialogDescription>

        <Image
          src="/campaings/navidad-2026.jpeg"
          alt="Feliz Navidad y próspero año 2027 - Soko DB"
          width={1536}
          height={1024}
          className="h-auto max-h-[85dvh] w-full object-contain"
          sizes="(max-width: 640px) 100vw, 900px"
        />
      </DialogContent>
    </Dialog>
  );
}