"use client";

import type { EditableAlarm } from "@/app/components/add-alarm-modal";

const dayOptions = ["L", "M", "MI", "J", "V", "S", "D"];

function formatTimeLabel(time: string) {
  const [hourText = "00", minute = "00"] = time.split(":");
  const hour = Number(hourText);
  const suffix = hour >= 12 ? "PM" : "AM";
  const normalizedHour = hour % 12 || 12;
  return `${String(normalizedHour).padStart(2, "0")}:${minute} ${suffix}`;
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

export function AlarmDetailsModal({
  alarm,
  onClose,
  onEdit,
  onDelete,
}: {
  alarm: EditableAlarm;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 px-4 py-6 sm:px-6"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-[468px] overflow-hidden rounded-[14px] bg-[#18e66b] text-black shadow-[0_22px_50px_rgba(0,0,0,0.35)]"
      >
        <div className="flex items-center justify-between border-b border-black/20 px-7 py-6">
          <h2 className="text-[2rem] font-bold">Detalles de la Alarma</h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-black/10"
            aria-label="Cerrar detalles de alarma"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="space-y-7 px-7 py-6">
          <div>
            <h3 className="text-[2rem] font-bold leading-none">{alarm.name}</h3>
            <p className="mt-2 text-lg">
              {alarm.origin} a {alarm.destination}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-[1.15rem] font-bold uppercase">Hora de inicio</p>
              <p className="mt-2 text-2xl">{formatTimeLabel(alarm.startTime)}</p>
            </div>
            <div>
              <p className="text-[1.15rem] font-bold uppercase">Hora de fin</p>
              <p className="mt-2 text-2xl">{formatTimeLabel(alarm.endTime)}</p>
            </div>
          </div>

          <div>
            <p className="text-[1.15rem] font-bold uppercase">Dias</p>
            <div className="mt-4 flex flex-wrap gap-4">
              {dayOptions.map((day, index) => {
                const isActive = alarm.activeDays.includes(index);

                return (
                  <span
                    key={`${day}-${index}`}
                    className={`flex h-11 w-11 items-center justify-center rounded-full border border-black text-sm font-semibold ${
                      isActive ? "bg-[#102417] text-white" : "bg-transparent text-black"
                    }`}
                  >
                    {day}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-[1.15rem] font-bold uppercase">Tiempo de desplazamiento</p>
              <p className="mt-2 text-xl">{alarm.travelMinutes} min</p>
            </div>
            <div>
              <p className="text-[1.15rem] font-bold uppercase">Sonido</p>
              <p className="mt-2 text-xl">{alarm.sound}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-3 border-t border-black/20 px-7 py-5 sm:grid-cols-2">
          <button
            type="button"
            onClick={onDelete}
            className="flex h-[52px] w-full items-center justify-center rounded-[8px] border border-black/20 bg-white/20 px-4 text-lg font-semibold uppercase text-black transition hover:bg-white/30"
          >
            Eliminar
          </button>
          <button
            type="button"
            onClick={onEdit}
            className="flex h-[52px] w-full items-center justify-center rounded-[8px] bg-[#102417] px-4 text-lg font-semibold uppercase text-white transition hover:bg-[#0b1a10]"
          >
            Editar
          </button>
        </div>
      </div>
    </div>
  );
}
