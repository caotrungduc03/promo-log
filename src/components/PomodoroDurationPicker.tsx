import { useState, type FormEvent } from 'react';
import { Check, RotateCcw, SlidersHorizontal } from 'lucide-react';

export interface PomodoroDurationPickerProps {
  minutes: number;
  defaultMinutes: number;
  onChangeDayMinutes: (minutes: number) => void;
  onChangeDefaultMinutes?: (minutes: number) => void;
}

const PRESET_MINUTES = [25, 30, 45, 50] as const;
const MIN_MINUTES = 1;
const MAX_MINUTES = 240;

function clampMinutes(value: number): number {
  return Math.min(MAX_MINUTES, Math.max(MIN_MINUTES, Math.round(value)));
}

export function PomodoroDurationPicker({
  minutes,
  defaultMinutes,
  onChangeDayMinutes,
}: PomodoroDurationPickerProps) {
  const isCustomActive = !PRESET_MINUTES.includes(
    minutes as (typeof PRESET_MINUTES)[number],
  );
  const isDefault = minutes === defaultMinutes;
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [draftMinutes, setDraftMinutes] = useState(String(minutes));
  const [customError, setCustomError] = useState<string | null>(null);

  const handleOpenCustom = () => {
    setDraftMinutes(String(minutes));
    setCustomError(null);
    setShowCustomInput((prev) => !prev);
  };

  const handleSelectPreset = (preset: number) => {
    setShowCustomInput(false);
    setCustomError(null);
    setDraftMinutes(String(preset));
    onChangeDayMinutes(preset);
  };

  const handleResetToDefault = () => {
    setShowCustomInput(false);
    setCustomError(null);
    setDraftMinutes(String(defaultMinutes));
    onChangeDayMinutes(defaultMinutes);
  };

  const handleApplyCustom = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = Number(draftMinutes);
    if (
      draftMinutes.trim() === '' ||
      !Number.isFinite(parsed) ||
      parsed < MIN_MINUTES ||
      parsed > MAX_MINUTES
    ) {
      setCustomError(
        `Enter a duration between ${MIN_MINUTES} and ${MAX_MINUTES} minutes.`,
      );
      return;
    }
    const next = clampMinutes(parsed);
    setCustomError(null);
    setDraftMinutes(String(next));
    onChangeDayMinutes(next);
    setShowCustomInput(false);
  };

  const handleStepCustom = (delta: number) => {
    const base = Number(draftMinutes);
    const current = Number.isFinite(base) && base >= MIN_MINUTES ? base : minutes;
    const next = clampMinutes(current + delta);
    setCustomError(null);
    setDraftMinutes(String(next));
    onChangeDayMinutes(next);
  };

  return (
    <section
      aria-label="Pomodoro session length"
      className="rounded-3xl bg-white p-3 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.06)]"
    >
      <div className="flex flex-wrap items-center gap-1">
        {PRESET_MINUTES.map((preset) => {
          const isSelected = minutes === preset;
          return (
            <button
              key={preset}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleSelectPreset(preset)}
              className={`min-h-11 min-w-10 shrink-0 rounded-2xl px-2 text-sm font-semibold tabular-nums transition-all active:scale-95 ${
                isSelected
                  ? 'bg-emerald-700 text-white shadow-sm shadow-emerald-700/25'
                  : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700'
              }`}
            >
              {preset}m
            </button>
          );
        })}

        <button
          type="button"
          aria-expanded={showCustomInput}
          aria-pressed={isCustomActive}
          aria-label="Custom duration"
          title="Custom duration"
          onClick={handleOpenCustom}
          className={`inline-flex min-h-11 min-w-10 shrink-0 items-center justify-center gap-1 rounded-2xl px-2 text-sm font-semibold tabular-nums transition-all active:scale-95 ${
            isCustomActive
              ? 'bg-emerald-700 text-white shadow-sm shadow-emerald-700/25'
              : showCustomInput
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
          }`}
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          {isCustomActive && <span>{minutes}m</span>}
        </button>

        <button
          type="button"
          disabled={isDefault}
          aria-label="Reset to default"
          title={`Reset to default (${defaultMinutes}m)`}
          onClick={handleResetToDefault}
          className={`ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-all ${
            isDefault
              ? 'cursor-default bg-slate-100/70 text-slate-400'
              : 'bg-amber-100 text-amber-800 hover:bg-amber-200 active:scale-95'
          }`}
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {showCustomInput && (
        <>
          <form
            noValidate
            onSubmit={handleApplyCustom}
            className="mt-2.5 flex items-center gap-2 rounded-2xl bg-slate-50 p-2.5"
          >
            <button
              type="button"
              onClick={() => handleStepCustom(-5)}
              aria-label="Decrease by 5 minutes"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-sm font-semibold text-slate-700 shadow-xs hover:bg-emerald-50 hover:text-emerald-700 active:scale-95"
            >
              -5
            </button>
            <input
              type="number"
              inputMode="numeric"
              min={MIN_MINUTES}
              max={MAX_MINUTES}
              value={draftMinutes}
              onChange={(event) => {
                setCustomError(null);
                setDraftMinutes(event.target.value);
              }}
              aria-label="Minutes per session"
              className="h-11 w-20 rounded-xl bg-white px-2.5 text-center text-sm font-semibold text-slate-900 shadow-xs"
            />
            <button
              type="button"
              onClick={() => handleStepCustom(5)}
              aria-label="Increase by 5 minutes"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-sm font-semibold text-slate-700 shadow-xs hover:bg-emerald-50 hover:text-emerald-700 active:scale-95"
            >
              +5
            </button>
            <button
              type="submit"
              aria-label="Apply"
              title="Apply"
              className="ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white shadow-sm shadow-emerald-700/25 transition-colors hover:bg-emerald-800 active:scale-95"
            >
              <Check className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
          {customError && (
            <p
              role="alert"
              className="mt-2 px-1 text-xs font-medium text-red-700"
            >
              {customError}
            </p>
          )}
        </>
      )}
    </section>
  );
}
