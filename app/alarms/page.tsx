"use client";

import { useEffect, useRef, useState } from "react";

type Alarm = {
  time: string;
  label: string;
  icon: "sun" | "book" | "meal";
  activeDays: number[];
  enabled: boolean;
};

const alarms: Alarm[] = [
  {
    time: "06:30",
    label: "Despertar",
    icon: "sun",
    activeDays: [0, 3, 4],
    enabled: true,
  },
  {
    time: "10:00",
    label: "Clase 1",
    icon: "book",
    activeDays: [0, 4],
    enabled: true,
  },
  {
    time: "12:50",
    label: "Almuerzo",
    icon: "meal",
    activeDays: [5],
    enabled: false,
  },
];

const weekDays = ["L", "M", "M", "J", "V", "S", "D"];

function AvatarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className="h-20 w-20" fill="none">
      <circle cx="32" cy="32" r="31" fill="#3DB31C" stroke="#E8E8E8" strokeWidth="4" />
      <circle cx="32" cy="27" r="10" fill="#EAEAEA" />
      <path d="M16.5 48c4.4-7 9.6-10.5 15.5-10.5S43.1 41 47.5 48" fill="#EAEAEA" />
    </svg>
  );
}

function AlarmGlyph() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <circle cx="12" cy="13" r="6.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 10v3.5l2.4 1.4M6 4 4 6M18 4l2 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SyncIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path d="M8 7H5V4M16 17h3v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 11a6 6 0 0 1 10-3M18 13a6 6 0 0 1-10 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path d="M9 6h10M9 12h10M9 18h10M5 6h.01M5 12h.01M5 18h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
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

function SunIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <path d="M5.5 6.5 12 4l6.5 2.5v10L12 19l-6.5-2.5v-10Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M12 4v15M5.5 6.5 12 9l6.5-2.5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

function MealIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none">
      <path d="M7 3v8M4.5 3v4.5A2.5 2.5 0 0 0 7 10M9.5 3v4.5A2.5 2.5 0 0 1 7 10v11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M15.5 3v18M19.5 3v7c0 1.7-1.8 2.6-4 2.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function AlarmTypeIcon({ icon }: { icon: Alarm["icon"] }) {
  if (icon === "book") return <BookIcon />;
  if (icon === "meal") return <MealIcon />;
  return <SunIcon />;
}

function MenuItem({
  label,
  icon,
  active = false,
  onClick,
}: {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex h-12 w-full items-center gap-3 rounded-[9px] px-4 text-left text-[1.05rem] font-semibold transition ${
        active ? "border border-white/80 text-white" : "text-white/90 hover:bg-white/5"
      }`}
    >
      <span>{icon}</span>
      <span>{label}</span>
    </button>
  );
}

function AlarmCard({ alarm }: { alarm: Alarm }) {
  const [activeDays, setActiveDays] = useState(alarm.activeDays);
  const [enabled, setEnabled] = useState(alarm.enabled);

  function toggleDay(dayIndex: number) {
    setActiveDays((currentDays) =>
      currentDays.includes(dayIndex)
        ? currentDays.filter((currentDay) => currentDay !== dayIndex)
        : [...currentDays, dayIndex].sort((left, right) => left - right),
    );
  }

  return (
    <article className="flex items-center gap-4 rounded-[14px] bg-[#21e36c] px-5 py-5 text-black shadow-[5px_6px_0px_#000]">
      <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[8px] border border-black/60">
        <AlarmTypeIcon icon={alarm.icon} />
      </div>

      <div className="min-w-[140px]">
        <p className="text-[2rem] font-bold leading-none">{alarm.time}</p>
        <p className="mt-1 text-[1.2rem]">{alarm.label}</p>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <div className="flex items-center gap-2">
          {weekDays.map((day, index) => {
            const isActive = activeDays.includes(index);
            return (
              <button
                type="button"
                key={`${day}-${index}`}
                aria-pressed={isActive}
                onClick={() => toggleDay(index)}
                className={`flex h-9 w-9 items-center justify-center rounded-full border border-black text-sm ${
                  isActive ? "bg-[#061d11] text-white" : "bg-transparent text-black"
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-pressed={enabled}
          onClick={() => setEnabled((currentValue) => !currentValue)}
          className="relative h-8 w-[52px] rounded-full border border-black/70 bg-[#061d11] transition"
        >
          <span
            className={`absolute top-1 h-6 w-6 rounded-full transition ${
              enabled ? "right-1 bg-[#22e36e]" : "left-1 bg-[#e5e5e5]"
            }`}
          />
        </button>
      </div>
    </article>
  );
}

export default function AlarmsPage() {
  const [isSyncOpen, setIsSyncOpen] = useState(false);
  const [showSyncSuccess, setShowSyncSuccess] = useState(false);
  const importInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!showSyncSuccess) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setShowSyncSuccess(false);
    }, 2200);

    return () => window.clearTimeout(timeoutId);
  }, [showSyncSuccess]);

  function handleSyncSuccess() {
    setIsSyncOpen(false);
    setShowSyncSuccess(true);
  }

  function handleImportChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (!event.target.files?.length) {
      return;
    }

    handleSyncSuccess();
    event.target.value = "";
  }

  return (
    <main className="min-h-screen bg-[#112116] px-10 py-8 text-white">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1680px] overflow-hidden rounded-none border border-white/15 bg-[linear-gradient(90deg,#072414_0%,#0a2515_20%,#0a2415_55%,#082313_100%)]">
        <aside className="flex w-[230px] flex-col border-r border-white/75 px-5 py-5">
          <div className="flex items-center gap-3">
            <AvatarIcon />
            <div>
              <p className="text-lg font-bold">Nombre</p>
              <p className="text-sm text-white/90">Mi Cuenta</p>
            </div>
          </div>

          <div className="mt-10 space-y-4">
            <MenuItem label="Sincronizar" icon={<SyncIcon />} onClick={() => setIsSyncOpen(true)} />
            <MenuItem label="Alarmas" icon={<AlarmGlyph />} active />
            <MenuItem label="Rutinas" icon={<ListIcon />} />
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="flex items-center justify-between border-b border-white/20 px-7 py-5">
            <div className="flex items-center gap-3">
              <AlarmGlyph />
              <h1 className="text-[2.1rem] font-bold">Mis Alarmas</h1>
            </div>

            <button
              type="button"
              className="inline-flex h-11 items-center gap-3 rounded-[10px] border border-white/80 px-6 text-lg font-semibold text-white transition hover:bg-white/5"
            >
              <PlusIcon />
              Anadir Alarma
            </button>
          </header>

          <div className="flex flex-1 flex-col justify-between">
            <div className="space-y-5 px-7 py-20">
              {alarms.map((alarm) => (
                <AlarmCard key={`${alarm.time}-${alarm.label}`} alarm={alarm} />
              ))}
            </div>

            <div className="border-t border-black/20 bg-[#21e36c] px-7 py-7">
              <div className="mx-auto flex w-full max-w-[610px] overflow-hidden rounded-[14px] border border-black/70 bg-[#21e36c] shadow-[5px_5px_0px_#000]">
                <button type="button" className="flex-1 bg-[#071d11] px-8 py-4 text-lg font-semibold text-white">
                  Hoy
                </button>
                <button type="button" className="flex-1 px-8 py-4 text-lg font-semibold text-black">
                  Semana
                </button>
                <button type="button" className="flex-1 border-l border-black/40 px-8 py-4 text-lg font-semibold text-black">
                  Mes
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {isSyncOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 px-6">
          <div className="w-full max-w-[404px] rounded-[12px] bg-[#18e66b] p-6 text-black shadow-[0_22px_50px_rgba(0,0,0,0.35)]">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setIsSyncOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-black transition hover:bg-black/10"
                aria-label="Cerrar sincronizacion"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="px-2 pb-2 pt-5">
              <h2 className="text-center text-[2rem] font-bold">Sincronizar</h2>
              <input
                ref={importInputRef}
                type="file"
                className="sr-only"
                onChange={handleImportChange}
              />

              <div className="mt-8 space-y-4">
                {["Google", "Outlook"].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={handleSyncSuccess}
                    className="flex h-[48px] w-full items-center justify-center rounded-[8px] bg-[#052717] text-lg font-semibold text-white transition hover:bg-[#073520]"
                  >
                    {option}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => importInputRef.current?.click()}
                  className="flex h-[48px] w-full items-center justify-center rounded-[8px] bg-[#052717] text-lg font-semibold text-white transition hover:bg-[#073520]"
                >
                  Importar
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {showSyncSuccess ? (
        <div className="fixed bottom-8 left-1/2 z-[60] -translate-x-1/2 rounded-[10px] bg-[#18e66b] px-6 py-3 text-base font-semibold text-black shadow-[0_16px_30px_rgba(0,0,0,0.35)]">
          sincronizacion exitosa
        </div>
      ) : null}
    </main>
  );
}
