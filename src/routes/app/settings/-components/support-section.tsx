import ActionItem from './action-item'
import { HelpCircle } from 'lucide-react'

const SupportSection = () => {
  return (
    <div className="bg-card border border-border rounded-lg lg:rounded-2xl p-5 sm:p-4 lg:p-6">
      <div className="flex items-center gap-3 mb-5 lg:mb-6">
        <div className="p-2 rounded-lg bg-chart-4/10">
          <HelpCircle className="h-5 w-5 text-chart-4" />
        </div>
        <h2 className="text-base sm:text-lg font-bold text-foreground">
          Support & About
        </h2>
      </div>
      <div className="space-y-1">
        <ActionItem label="Help Center" />
        <ActionItem label="Contact Support" />
        <ActionItem label="Terms of Service" />
        <ActionItem label="Privacy Policy" />
        <ActionItem label="App Version" value="1.0.0" />
      </div>
    </div>
  )
}

export default SupportSection
