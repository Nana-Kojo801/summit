import { Settings } from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { usePractice } from '../practice-store'

export function CustomSettingsPanel() {
  const { 
    minNumber, 
    maxNumber, 
    timeLimit, 
    questionCount,
    setMinNumber,
    setMaxNumber,
    setTimeLimit,
    setQuestionCount
  } = usePractice()

  return (
    <div className="bg-card border border-border rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <Settings className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-bold text-foreground">Custom Settings</h2>
      </div>
      
      <div className="grid sm:grid-cols-2 gap-6">
        {/* Number Range */}
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Minimum Number
            </label>
            <input 
              type="number" 
              value={minNumber} 
              onChange={(e) => setMinNumber(Number(e.target.value))} 
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" 
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Maximum Number
            </label>
            <input 
              type="number" 
              value={maxNumber} 
              onChange={(e) => setMaxNumber(Number(e.target.value))} 
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" 
            />
          </div>
        </div>

        {/* Session Settings */}
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Time Limit (seconds)
            </label>
            <Select value={String(timeLimit)} onValueChange={(value) => setTimeLimit(Number(value))}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select time limit" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30">30 seconds</SelectItem>
                <SelectItem value="60">1 minute</SelectItem>
                <SelectItem value="120">2 minutes</SelectItem>
                <SelectItem value="180">3 minutes</SelectItem>
                <SelectItem value="300">5 minutes</SelectItem>
                <SelectItem value="0">No limit</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Number of Questions
            </label>
            <Select value={String(questionCount)} onValueChange={(value) => setQuestionCount(Number(value))}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select question count" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5 questions</SelectItem>
                <SelectItem value="10">10 questions</SelectItem>
                <SelectItem value="15">15 questions</SelectItem>
                <SelectItem value="20">20 questions</SelectItem>
                <SelectItem value="25">25 questions</SelectItem>
                <SelectItem value="50">50 questions</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  )
}