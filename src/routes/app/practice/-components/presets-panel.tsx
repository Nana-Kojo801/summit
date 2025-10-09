import { Save, Trash2, Check, Bookmark, Star, Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { useMutation, useSuspenseQuery } from '@tanstack/react-query'
import { convexQuery, useConvexMutation } from '@convex-dev/react-query'
import { api } from '@convex/_generated/api'
import { usePracticeStore } from '../-practice-provider'
import type { PracticePreset } from '@/types'

export function PresetsPanel() {
  const { data: presets } = useSuspenseQuery(
    convexQuery(api.practicePresets.getPresets, {}),
  )
  const addPresetMutation = useMutation({
    mutationFn: useConvexMutation(api.practicePresets.addPreset),
    onSuccess: () => {
      setPresetName('')
      setShowInput(false)
    },
  })
  const deletePresetMutation = useMutation({
    mutationFn: useConvexMutation(api.practicePresets.deletePreset)
  })
  const { practiceSettingsForm } = usePracticeStore()

  const [showInput, setShowInput] = useState(false)
  const [presetName, setPresetName] = useState('')
  const {activePresetId, setActivePresetId} = usePracticeStore()

  const loadPreset = (preset: PracticePreset) => {
    if(activePresetId === preset._id) return
    setActivePresetId(preset._id)
    const config = preset.config
    for (const key in config) {
      const setting = key as keyof typeof config
      practiceSettingsForm.setValue(setting, preset.config[setting])
    }
  }

  const handleSavePreset = () => {
    if (presetName.trim()) {
      const config = practiceSettingsForm.getValues()
      addPresetMutation.mutate({ name: presetName, config })
    }
  }

  const deletePreset = (presetId: PracticePreset["_id"]) => {
    if(presetId === activePresetId) setActivePresetId(null)
    deletePresetMutation.mutate({ presetId })
  }

  return (
    <div className="bg-gradient-to-br from-card to-card/50 border border-border rounded-2xl p-4 sm:p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="p-2 rounded-lg bg-accent/10">
            <Bookmark className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-foreground">
            Saved Presets
          </h2>
        </div>
        {!showInput && (
          <Button
            size="sm"
            onClick={() => setShowInput(true)}
            className="gap-1.5"
          >
            <Plus className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Save</span>
          </Button>
        )}
      </div>

      {showInput && (
        <div className="mb-4 bg-background/50 rounded-xl p-3 border border-primary/20">
          <div className="flex items-center gap-2 mb-2">
            <Save className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">
              Save Current Settings
            </span>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={presetName}
              onChange={(e) => setPresetName(e.target.value)}
              placeholder="Enter preset name..."
              className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSavePreset()
                if (e.key === 'Escape') {
                  setShowInput(false)
                  setPresetName('')
                }
              }}
              autoFocus
            />
            <Button
              size="sm"
              onClick={handleSavePreset}
              disabled={!presetName.trim() || addPresetMutation.isPending}
              className="px-3"
            >
              <Check className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setShowInput(false)
                setPresetName('')
              }}
              className="px-3"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {presets.length === 0 ? (
        <div className="text-center py-8 sm:py-12 bg-background/30 rounded-xl border border-dashed border-border">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-muted/50 mb-3">
            <Star className="h-6 w-6 text-muted-foreground" />
          </div>
          <p className="text-sm text-muted-foreground max-w-[240px] mx-auto">
            No presets saved yet. Configure your perfect settings and save them!
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-2 sm:gap-3">
          {presets.map((preset) => (
            <div
              key={preset._id}
              className={`group relative flex items-start gap-3 p-3 rounded-xl border-2 transition-all text-left ${
                activePresetId === preset._id
                  ? 'border-primary bg-primary/5 shadow-sm shadow-primary/10'
                  : 'border-border bg-background/50 hover:border-primary/50 hover:bg-muted/30 hover:shadow-sm'
              }`}
              onClick={() => loadPreset(preset)}
            >
              {/* Preset Icon */}
              <div
                className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${
                  activePresetId === preset._id
                    ? 'bg-primary/10'
                    : 'bg-muted/50 group-hover:bg-primary/5'
                }`}
              >
                <Bookmark
                  className={`h-5 w-5 ${
                    activePresetId === preset._id
                      ? 'text-primary fill-primary/20'
                      : 'text-muted-foreground group-hover:text-primary'
                  }`}
                />
              </div>

              {/* Preset Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-semibold text-sm text-foreground truncate">
                    {preset.name}
                  </h3>
                  {activePresetId === preset._id && (
                    <div className="flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="truncate">
                    {preset.config.selectedOperations.length === 1
                      ? preset.config.selectedOperations[0].charAt(0).toUpperCase() +
                        preset.config.selectedOperations[0].slice(1)
                      : `${preset.config.selectedOperations.length} operations`}
                  </span>
                  <span>•</span>
                  <span>{preset.config.questionCount} Qs</span>
                </div>
              </div>

              {/* Delete Button */}
              <Button
                onClick={(e) => {
                  e.stopPropagation()
                  deletePreset(preset._id)
                }}
                variant="destructive"
                size="icon"
                className="absolute top-2 right-2 text-sm"
                title="Delete preset"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
