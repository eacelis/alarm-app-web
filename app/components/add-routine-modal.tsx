"use client";

import { useState } from "react";

export type RoutineDraft = {
  id: string;
  name: string;
  minutes: number;
  activeDays: number[];
  enabled: boolean;
};

const dayLabels = ["L", "M", "MI", "J", "V", "S", "D"];

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path
        d="M6 6l12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AddRoutineModal({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (routine: RoutineDraft) => void;
}) {
  const [name, setName] = useState("");
  const [minutes, setMinutes] = useState("0");
  const [activeDays, setActiveDays] = useState<number[]>([2]);

  function toggleDay(dayIndex: number) {
    setActiveDays((currentDays) =>
      currentDays.includes(dayIndex)
        ? currentDays.filter((currentDay) => currentDay !== dayIndex)
        : [...currentDays, dayIndex].sort((left, right) => left - right),
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    onSave({
      id: `routine-${Date.now()}`,
      name: name.trim() || "Nueva Rutina",
      minutes: Number(minutes) || 0,
      activeDays,
      enabled: false,
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 px-4 py-6 sm:px-6"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-[428px] overflow-hidden rounded-[14px] bg-[#18e66b] text-black shadow-[0_22px_50px_rgba(0,0,0,0.35)]"
      >
        <div className="flex items-center justify-between px-6 py-6">
          <h2 className="text-[2rem] font-bold">Anadir Rutina</h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-black/10"
            aria-label="Cerrar anadir rutina"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="space-y-6 px-6 pb-7">
          <label className="block">
            <span className="mb-3 block text-[1.05rem]">Nombre de la rutina</span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Ej. Yoga manana"
              className="h-13 w-full rounded-[8px] bg-[#102417] px-4 text-lg text-white outline-none placeholder:text-white/75"
            />
          </label>

          <label className="block">
            <span className="mb-3 block text-[1.05rem]">Duracion (minutos)</span>
            <input
              type="number"
              min="0"
              value={minutes}
              onChange={(event) => setMinutes(event.target.value)}
              className="h-13 w-full rounded-[8px] bg-[#102417] px-4 text-lg text-white outline-none"
            />
          </label>

          <div>
            <span className="mb-3 block text-[1.05rem]">Repetir los dias</span>
            <div className="flex flex-wrap gap-4">
              {dayLabels.map((day, index) => {
                const isSelected = activeDays.includes(index);

                return (
                  <button
                    key={`${day}-${index}`}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleDay(index)}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border border-black text-sm font-semibold transition ${
                      isSelected ? "bg-[#102417] text-white" : "bg-transparent text-black"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="flex h-[52px] w-full items-center justify-center rounded-[8px] border border-white/70 bg-[#102417] px-4 text-lg font-semibold text-white transition hover:bg-[#0b1a10]"
          >
            Guardar Rutina
          </button>
        </div>
      </form>
    </div>
  );
}
