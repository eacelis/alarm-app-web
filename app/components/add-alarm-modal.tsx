"use client";

import { useState } from "react";

export type EditableAlarm = {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  activeDays: number[];
  origin: string;
  destination: string;
  sound: string;
  travelMinutes: number;
};

const dayOptions = ["L", "M", "MI", "J", "V", "S", "D"];
const hourOptions = Array.from({ length: 24 }, (_, index) =>
  String(index).padStart(2, "0"),
);
const minuteOptions = ["00", "15", "30", "45"];

function splitTime(time: string) {
  const [hour = "07", minute = "00"] = time.split(":");
  return { hour, minute };
}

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

function ClockIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 8.5v4l2.5 1.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TimeSelect({
  value,
  options,
  onChange,
  widthClass = "flex-1",
}: {
  value: string;
  options: string[];
  onChange: (value: string) => void;
  widthClass?: string;
}) {
  return (
    <div className={`relative ${widthClass} pr-8`}>
      <span className="flex h-full min-w-[28px] items-center text-lg font-medium text-white">
        {value}
      </span>
      <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-white/75">
        <ChevronDownIcon />
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="absolute inset-0 h-full w-full cursor-pointer appearance-none opacity-0 outline-none"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export function AddAlarmModal({
  mode = "create",
  initialAlarm,
  onClose,
  onSave,
}: {
  mode?: "create" | "edit";
  initialAlarm?: EditableAlarm | null;
  onClose: () => void;
  onSave: (alarm: EditableAlarm) => void;
}) {
  const baseAlarm = initialAlarm ?? {
    id: "",
    name: "",
    startTime: "07:00",
    endTime: "08:00",
    activeDays: [2],
    origin: "",
    destination: "",
    sound: "Por defecto",
    travelMinutes: 15,
  };

  const startParts = splitTime(baseAlarm.startTime);
  const endParts = splitTime(baseAlarm.endTime);

  const [name, setName] = useState(baseAlarm.name);
  const [startHour, setStartHour] = useState(startParts.hour);
  const [startMinute, setStartMinute] = useState(startParts.minute);
  const [endHour, setEndHour] = useState(endParts.hour);
  const [endMinute, setEndMinute] = useState(endParts.minute);
  const [selectedDays, setSelectedDays] = useState(baseAlarm.activeDays);
  const [origin, setOrigin] = useState(baseAlarm.origin);
  const [destination, setDestination] = useState(baseAlarm.destination);
  const [sound, setSound] = useState(baseAlarm.sound);

  function toggleDay(dayIndex: number) {
    setSelectedDays((currentDays) =>
      currentDays.includes(dayIndex)
        ? currentDays.filter((currentDay) => currentDay !== dayIndex)
        : [...currentDays, dayIndex].sort((left, right) => left - right),
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    onSave({
      ...baseAlarm,
      name: name.trim() || "Nueva alarma",
      startTime: `${startHour}:${startMinute}`,
      endTime: `${endHour}:${endMinute}`,
      activeDays: selectedDays,
      origin: origin.trim() || "Ubicacion actual",
      destination: destination.trim() || "Destino pendiente",
      sound,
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
        className="w-full max-w-[468px] overflow-hidden rounded-[14px] bg-[#18e66b] text-black shadow-[0_22px_50px_rgba(0,0,0,0.35)]"
      >
        <div className="flex items-center justify-between border-b border-black/20 px-7 py-6">
          <h2 className="text-[2rem] font-bold">
            {mode === "edit" ? "Editar Alarma" : "Anadir Alarma"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-black/10"
            aria-label="Cerrar modal de alarma"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="space-y-6 px-7 py-6">
          <label className="block">
            <span className="mb-3 block text-sm font-bold uppercase">Nombre</span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Ej. Trabajo"
              className="h-12 w-full rounded-[8px] bg-[#102417] px-4 text-lg text-white outline-none placeholder:text-white/75"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-3 block text-sm font-bold uppercase">Hora de inicio</span>
              <div className="flex h-12 items-center rounded-[8px] border border-black/15 bg-[#102417] px-3 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <TimeSelect value={startHour} options={hourOptions} onChange={setStartHour} />
                <span className="px-3 text-lg font-semibold text-white/85">:</span>
                <TimeSelect
                  value={startMinute}
                  options={minuteOptions}
                  onChange={setStartMinute}
                  widthClass="w-[88px]"
                />
                <span className="ml-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/8 text-white/80">
                  <ClockIcon />
                </span>
              </div>
            </label>

            <label className="block">
              <span className="mb-3 block text-sm font-bold uppercase">Hora de fin</span>
              <div className="flex h-12 items-center rounded-[8px] border border-black/15 bg-[#102417] px-3 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <TimeSelect value={endHour} options={hourOptions} onChange={setEndHour} />
                <span className="px-3 text-lg font-semibold text-white/85">:</span>
                <TimeSelect
                  value={endMinute}
                  options={minuteOptions}
                  onChange={setEndMinute}
                  widthClass="w-[88px]"
                />
                <span className="ml-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/8 text-white/80">
                  <ClockIcon />
                </span>
              </div>
            </label>
          </div>

          <div>
            <span className="mb-3 block text-sm font-bold uppercase">Dias de la semana</span>
            <div className="flex flex-wrap gap-4">
              {dayOptions.map((day, index) => {
                const isSelected = selectedDays.includes(index);

                return (
                  <button
                    key={day}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleDay(index)}
                    className={`flex h-11 w-11 items-center justify-center rounded-full border border-black text-sm font-semibold transition ${
                      isSelected ? "bg-[#102417] text-white" : "bg-transparent text-black"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-3 block text-sm font-bold uppercase">Origen</span>
              <input
                type="text"
                value={origin}
                onChange={(event) => setOrigin(event.target.value)}
                placeholder="Ubicacion actual"
                className="h-12 w-full rounded-[8px] bg-[#102417] px-4 text-lg text-white outline-none placeholder:text-white/75"
              />
            </label>

            <label className="block">
              <span className="mb-3 block text-sm font-bold uppercase">Destino</span>
              <input
                type="text"
                value={destination}
                onChange={(event) => setDestination(event.target.value)}
                placeholder="Oficina"
                className="h-12 w-full rounded-[8px] bg-[#102417] px-4 text-lg text-white outline-none placeholder:text-white/75"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-3 block text-sm font-bold uppercase">Seleccion de sonido</span>
            <select
              value={sound}
              onChange={(event) => setSound(event.target.value)}
              className="h-12 w-full rounded-[8px] bg-[#102417] px-4 text-lg text-white outline-none"
            >
              <option>Por defecto</option>
              <option>Clasico</option>
              <option>Suave</option>
            </select>
          </label>
        </div>

        <div className="border-t border-black/20 px-7 py-5">
          <button
            type="submit"
            className="flex h-[52px] w-full items-center justify-center rounded-[8px] bg-[#102417] px-4 text-lg font-semibold text-white transition hover:bg-[#0b1a10]"
          >
            Guardar
          </button>
        </div>
      </form>
    </div>
  );
}
