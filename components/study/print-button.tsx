'use client'

import { Printer } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function PrintButton() {
  return (
    <Button variant="outline" size="sm" className="no-print shrink-0 self-start" onClick={() => window.print()}>
      <Printer data-icon="inline-start" />
      Print / PDF
    </Button>
  )
}
