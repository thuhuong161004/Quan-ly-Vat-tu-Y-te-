'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Calendar } from '@/components/ui/calendar'
import { Filter, X, CalendarIcon, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { format } from 'date-fns'
import { vi } from 'date-fns/locale'

export interface FilterOption {
  value: string
  label: string
}

export interface FilterField {
  id: string
  label: string
  type: 'select' | 'multiselect' | 'date' | 'daterange' | 'text'
  options?: FilterOption[]
  placeholder?: string
}

export interface FilterValues {
  [key: string]: string | string[] | Date | { from?: Date; to?: Date } | undefined
}

interface FilterPanelProps {
  fields: FilterField[]
  values: FilterValues
  onChange: (values: FilterValues) => void
  onReset: () => void
}

export function FilterPanel({ fields, values, onChange, onReset }: FilterPanelProps) {
  const [isOpen, setIsOpen] = useState(false)

  const activeFiltersCount = Object.values(values).filter(v => {
    if (Array.isArray(v)) return v.length > 0
    if (typeof v === 'object' && v !== null && !(v instanceof Date)) {
      return (v as { from?: Date; to?: Date }).from || (v as { from?: Date; to?: Date }).to
    }
    return v !== undefined && v !== '' && v !== 'all'
  }).length

  const handleChange = (fieldId: string, value: any) => {
    onChange({ ...values, [fieldId]: value })
  }

  const handleMultiSelectToggle = (fieldId: string, optionValue: string) => {
    const currentValues = (values[fieldId] as string[]) || []
    const newValues = currentValues.includes(optionValue)
      ? currentValues.filter(v => v !== optionValue)
      : [...currentValues, optionValue]
    handleChange(fieldId, newValues)
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2">
          <Filter className="w-4 h-4" />
          Bộ Lọc
          {activeFiltersCount > 0 && (
            <Badge variant="secondary" className="ml-1 bg-primary text-primary-foreground h-5 w-5 p-0 flex items-center justify-center text-xs">
              {activeFiltersCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-4" align="end">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-sm">Bộ Lọc Nâng Cao</h4>
            {activeFiltersCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  onReset()
                }}
                className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground"
              >
                Xóa tất cả
              </Button>
            )}
          </div>

          <div className="space-y-3">
            {fields.map((field) => (
              <div key={field.id} className="space-y-1.5">
                <Label className="text-xs font-medium text-muted-foreground">
                  {field.label}
                </Label>

                {field.type === 'select' && field.options && (
                  <Select
                    value={(values[field.id] as string) || 'all'}
                    onValueChange={(value) => handleChange(field.id, value)}
                  >
                    <SelectTrigger className="h-9">
                      <SelectValue placeholder={field.placeholder || 'Chọn...'} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tất cả</SelectItem>
                      {field.options.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}

                {field.type === 'multiselect' && field.options && (
                  <div className="space-y-2 max-h-32 overflow-y-auto border rounded-md p-2">
                    {field.options.map((option) => {
                      const currentValues = (values[field.id] as string[]) || []
                      return (
                        <div key={option.value} className="flex items-center gap-2">
                          <Checkbox
                            id={`${field.id}-${option.value}`}
                            checked={currentValues.includes(option.value)}
                            onCheckedChange={() => handleMultiSelectToggle(field.id, option.value)}
                          />
                          <label
                            htmlFor={`${field.id}-${option.value}`}
                            className="text-sm cursor-pointer"
                          >
                            {option.label}
                          </label>
                        </div>
                      )
                    })}
                  </div>
                )}

                {field.type === 'text' && (
                  <Input
                    value={(values[field.id] as string) || ''}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    placeholder={field.placeholder}
                    className="h-9"
                  />
                )}

                {field.type === 'date' && (
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          'w-full justify-start text-left font-normal h-9',
                          !values[field.id] && 'text-muted-foreground'
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {values[field.id] instanceof Date
                          ? format(values[field.id] as Date, 'dd/MM/yyyy', { locale: vi })
                          : field.placeholder || 'Chọn ngày'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={values[field.id] as Date | undefined}
                        onSelect={(date) => handleChange(field.id, date)}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                )}

                {field.type === 'daterange' && (
                  <div className="flex gap-2">
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            'flex-1 justify-start text-left font-normal h-9 text-xs',
                            !(values[field.id] as { from?: Date })?.from && 'text-muted-foreground'
                          )}
                        >
                          <CalendarIcon className="mr-1 h-3 w-3" />
                          {(values[field.id] as { from?: Date })?.from
                            ? format((values[field.id] as { from: Date }).from, 'dd/MM/yy', { locale: vi })
                            : 'Từ'}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={(values[field.id] as { from?: Date })?.from}
                          onSelect={(date) => handleChange(field.id, { ...(values[field.id] as object), from: date })}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            'flex-1 justify-start text-left font-normal h-9 text-xs',
                            !(values[field.id] as { to?: Date })?.to && 'text-muted-foreground'
                          )}
                        >
                          <CalendarIcon className="mr-1 h-3 w-3" />
                          {(values[field.id] as { to?: Date })?.to
                            ? format((values[field.id] as { to: Date }).to, 'dd/MM/yy', { locale: vi })
                            : 'Đến'}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={(values[field.id] as { to?: Date })?.to}
                          onSelect={(date) => handleChange(field.id, { ...(values[field.id] as object), to: date })}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex gap-2 pt-2 border-t">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => {
                onReset()
                setIsOpen(false)
              }}
            >
              Đặt lại
            </Button>
            <Button
              size="sm"
              className="flex-1"
              onClick={() => setIsOpen(false)}
            >
              Áp dụng
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

// Active filter tags component
interface ActiveFiltersProps {
  fields: FilterField[]
  values: FilterValues
  onChange: (values: FilterValues) => void
}

export function ActiveFilters({ fields, values, onChange }: ActiveFiltersProps) {
  const activeFilters: { fieldId: string; fieldLabel: string; value: string; valueLabel: string }[] = []

  fields.forEach(field => {
    const value = values[field.id]
    if (!value || value === 'all') return

    if (field.type === 'select' && field.options) {
      const option = field.options.find(o => o.value === value)
      if (option) {
        activeFilters.push({
          fieldId: field.id,
          fieldLabel: field.label,
          value: value as string,
          valueLabel: option.label,
        })
      }
    } else if (field.type === 'multiselect' && Array.isArray(value) && value.length > 0) {
      value.forEach(v => {
        const option = field.options?.find(o => o.value === v)
        if (option) {
          activeFilters.push({
            fieldId: field.id,
            fieldLabel: field.label,
            value: v,
            valueLabel: option.label,
          })
        }
      })
    } else if (field.type === 'text' && typeof value === 'string' && value.trim()) {
      activeFilters.push({
        fieldId: field.id,
        fieldLabel: field.label,
        value: value,
        valueLabel: value,
      })
    } else if (field.type === 'date' && value instanceof Date) {
      activeFilters.push({
        fieldId: field.id,
        fieldLabel: field.label,
        value: value.toISOString(),
        valueLabel: format(value, 'dd/MM/yyyy', { locale: vi }),
      })
    } else if (field.type === 'daterange') {
      const range = value as { from?: Date; to?: Date }
      if (range.from || range.to) {
        const label = [
          range.from ? format(range.from, 'dd/MM/yy', { locale: vi }) : '...',
          range.to ? format(range.to, 'dd/MM/yy', { locale: vi }) : '...'
        ].join(' - ')
        activeFilters.push({
          fieldId: field.id,
          fieldLabel: field.label,
          value: 'daterange',
          valueLabel: label,
        })
      }
    }
  })

  if (activeFilters.length === 0) return null

  const removeFilter = (fieldId: string, value: string) => {
    const field = fields.find(f => f.id === fieldId)
    if (!field) return

    if (field.type === 'multiselect') {
      const currentValues = (values[fieldId] as string[]) || []
      onChange({ ...values, [fieldId]: currentValues.filter(v => v !== value) })
    } else if (field.type === 'daterange') {
      onChange({ ...values, [fieldId]: undefined })
    } else {
      onChange({ ...values, [fieldId]: undefined })
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {activeFilters.map((filter, index) => (
        <Badge
          key={`${filter.fieldId}-${filter.value}-${index}`}
          variant="secondary"
          className="flex items-center gap-1 pr-1"
        >
          <span className="text-xs text-muted-foreground mr-1">{filter.fieldLabel}:</span>
          {filter.valueLabel}
          <Button
            variant="ghost"
            size="sm"
            className="h-4 w-4 p-0 hover:bg-transparent"
            onClick={() => removeFilter(filter.fieldId, filter.value)}
          >
            <X className="h-3 w-3" />
          </Button>
        </Badge>
      ))}
    </div>
  )
}
