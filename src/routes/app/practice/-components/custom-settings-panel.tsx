import {
  Settings,
  Hash,
  Clock,
  Timer,
  Zap,
  Play,
  ChevronRight,
} from 'lucide-react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { usePracticeStore } from '../-practice-provider'
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  Form,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { useWatch } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import type { PracticeSchema } from '@/lib/validators'
import { useGamePlayStore } from '@/components/gameplay/game-play-store'

export function CustomSettingsPanel() {
  const { practiceSettingsForm, setCurrentView } = usePracticeStore()
  const { init } = useGamePlayStore()

  const sequenceType = useWatch({
    control: practiceSettingsForm.control,
    name: 'sequenceType',
  })

  const onSubmit = (values: PracticeSchema) => {
    init(values)
    setCurrentView("gameplay")
  }

  return (
    <div className="bg-gradient-to-br from-card to-card/50 border border-border rounded-2xl p-4 sm:p-6 shadow-sm">
      <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
        <div className="p-2 rounded-lg bg-primary/10">
          <Settings className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-foreground">
          Custom Settings
        </h2>
      </div>

      <Form {...practiceSettingsForm}>
        <form onSubmit={practiceSettingsForm.handleSubmit(onSubmit)}>
          <div className="space-y-4 sm:space-y-6">
            {/* Number Range */}
            <div className="bg-background/50 rounded-xl p-3 sm:p-4 border border-border/50">
              <div className="flex items-center gap-2 mb-3">
                <Hash className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">
                  Number Range
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <FormField
                  control={practiceSettingsForm.control}
                  name="minNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-medium text-muted-foreground">
                        Minimum
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          {...field}
                          onChange={(e) =>
                            field.onChange(Number(e.target.value))
                          }
                          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={practiceSettingsForm.control}
                  name="maxNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-medium text-muted-foreground">
                        Maximum
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          {...field}
                          onChange={(e) =>
                            field.onChange(Number(e.target.value))
                          }
                          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Session Settings */}
            <div className="bg-background/50 rounded-xl p-3 sm:p-4 border border-border/50">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">
                  Session Settings
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <FormField
                  control={practiceSettingsForm.control}
                  name="timeLimit"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-medium text-muted-foreground">
                        Time Limit
                      </FormLabel>
                      <Select
                        onValueChange={(value) => field.onChange(Number(value))}
                        value={String(field.value)}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full text-sm">
                            <SelectValue placeholder="Select time" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="30">30s</SelectItem>
                          <SelectItem value="60">1 min</SelectItem>
                          <SelectItem value="120">2 mins</SelectItem>
                          <SelectItem value="180">3 mins</SelectItem>
                          <SelectItem value="300">5 mins</SelectItem>
                          <SelectItem value="0">No limit</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={practiceSettingsForm.control}
                  name="questionCount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-medium text-muted-foreground">
                        Questions
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          {...field}
                          onChange={(e) =>
                            field.onChange(Number(e.target.value))
                          }
                          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Sequence Settings */}
            <div className="bg-background/50 rounded-xl p-3 sm:p-4 border border-border/50">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">
                  Sequence Settings
                </h3>
              </div>
              <div className="space-y-3">
                {/* Sequence Length Type */}
                <FormField
                  control={practiceSettingsForm.control}
                  name="sequenceType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-medium text-muted-foreground">
                        Length Type
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full text-sm">
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="fixed">Fixed Length</SelectItem>
                          <SelectItem value="range">Random Range</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Length Values */}
                {sequenceType === 'fixed' ? (
                  <FormField
                    control={practiceSettingsForm.control}
                    name="sequenceLength"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-medium text-muted-foreground">
                          Length
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            {...field}
                            onChange={(e) =>
                              field.onChange(Number(e.target.value))
                            }
                            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <FormField
                      control={practiceSettingsForm.control}
                      name="minSequenceLength"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-medium text-muted-foreground">
                            Min Length
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              {...field}
                              onChange={(e) =>
                                field.onChange(Number(e.target.value))
                              }
                              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={practiceSettingsForm.control}
                      name="maxSequenceLength"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-medium text-muted-foreground">
                            Max Length
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              {...field}
                              onChange={(e) =>
                                field.onChange(Number(e.target.value))
                              }
                              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Sequence Speed */}
            <div className="bg-background/50 rounded-xl p-3 sm:p-4 border border-border/50">
              <div className="flex items-center gap-2 mb-3">
                <Timer className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">
                  Display Interval
                </h3>
              </div>
              <FormField
                control={practiceSettingsForm.control}
                name="sequenceSpeed"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-medium text-muted-foreground">
                      Time between numbers (ms)
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                        className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button className="w-full group">
              <Play className="h-4 w-4 sm:h-5 sm:w-5" />
              Start Practice
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-0.5 transition-transform" />
            </Button>
          </div>
        </form>
      </Form>
    </div>
  )
}
