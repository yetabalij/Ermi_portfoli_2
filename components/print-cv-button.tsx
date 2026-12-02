"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PrintCvButton() {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={() => window.print()}
      className="gap-2 border-white/15 bg-[#1c203a] text-white hover:border-[#6387f2] hover:text-[#6387f2]"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      Print View
    </Button>
  );
}
