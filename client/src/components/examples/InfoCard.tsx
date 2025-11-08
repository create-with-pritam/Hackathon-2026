import InfoCard from '../InfoCard'
import { Trophy } from 'lucide-react'

export default function InfoCardExample() {
  return (
    <div className="p-8 max-w-md">
      <InfoCard 
        title="First Prize" 
        description="Win amazing rewards"
        icon={Trophy}
      >
        <p className="text-2xl font-bold text-primary">₹50,000</p>
        <p className="text-sm text-muted-foreground mt-2">Plus Certificate of Achievement</p>
      </InfoCard>
    </div>
  )
}
