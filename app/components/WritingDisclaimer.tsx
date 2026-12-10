"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { CodeComment } from "./SectionParts"

// Once acknowledged, the popup stays closed for the rest of the visit.
const ACK_KEY = "writing-disclaimer-ack"

const WritingDisclaimer = () => {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || sessionStorage.getItem(ACK_KEY)) return

    // Esc closes the dialog too, so the close event counts as acknowledged.
    const acknowledge = () => sessionStorage.setItem(ACK_KEY, "1")
    dialog.addEventListener("close", acknowledge)
    dialog.showModal()

    return () => dialog.removeEventListener("close", acknowledge)
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="writing-disclaimer-title"
      className="m-auto w-fit max-w-[calc(100%-2rem)] rounded-xl border bg-background p-6 text-center text-foreground shadow-lg backdrop:bg-black/50"
    >
      <CodeComment className="text-xs font-medium uppercase tracking-wide">Disclaimer</CodeComment>
      <p id="writing-disclaimer-title" className="mt-3 flex flex-col gap-1 text-sm sm:text-base leading-relaxed">
        <span className="text-balance">The ideas and reflections in my writing are all my own.</span>
        <span className="text-balance">They are not a representation of my employer.</span>
      </p>
      <form method="dialog" className="mt-6 flex justify-center">
        <Button type="submit" autoFocus>
          I understand
        </Button>
      </form>
    </dialog>
  )
}

export default WritingDisclaimer
