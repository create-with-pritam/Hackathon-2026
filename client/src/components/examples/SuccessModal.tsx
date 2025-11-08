import SuccessModal from '../SuccessModal'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function SuccessModalExample() {
  const [open, setOpen] = useState(false)
  
  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Show Success Modal</Button>
      <SuccessModal 
        open={open} 
        onClose={() => setOpen(false)}
        registrationId="HACK2026-A1B2C3"
      />
    </div>
  )
}
