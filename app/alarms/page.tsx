"use client";

import { AddAlarmModal, type EditableAlarm } from "@/app/components/add-alarm-modal";
import { AlarmDetailsModal } from "@/app/components/alarm-details-modal";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Alarm = EditableAlarm & {
  icon: "sun" | "book" | "meal";
  enabled: boolean;
};

const initialAlarms: Alarm[] = [
  {
    id: "wake-up",
    name: "Despertar",
    startTime: "06:30",
    endTime: "07:00",
    icon: "sun",
    activeDays: [0, 3, 4],
    origin: "Casa",
    destination: "Trabajo",
    sound: "Suave",
    travelMinutes: 25,
    enabled: true,
  },
  {
    id: "class-1",
    name: "Clase 1",
    startTime: "10:00",
    endTime: "11:30",
    icon: "book",
    activeDays: [0, 4],
    origin: "Casa",
    destination: "Universidad",
    sound: "Clasico",
    travelMinutes: 40,
    enabled: true,
  },
  {
    id: "lunch",
    name: "Almuerzo",
    startTime: "12:50",
    endTime: "13:30",
    icon: "meal",
    activeDays: [5],
    origin: "Oficina",
    destination: "Restaurante",
    sound: "Por defecto",
    travelMinutes: 10,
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
  href,
}: {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  href?: string;
}) {
  const className = `flex h-12 w-full items-center gap-3 rounded-[9px] px-4 text-left text-[1.05rem] font-semibold transition ${
    active ? "border border-white/80 text-white" : "text-white/90 hover:bg-white/5"
  }`;

  if (href) {
    return (
      <Link href={href} className={className}>
        <span>{icon}</span>
        <span>{label}</span>
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={className}>
      <span>{icon}</span>
      <span>{label}</span>
    </button>
  );
}

function AlarmCard({
  alarm,
  onOpen,
  onToggleDay,
  onToggleEnabled,
}: {
  alarm: Alarm;
  onOpen: () => void;
  onToggleDay: (dayIndex: number) => void;
  onToggleEnabled: () => void;
}) {
  return (
    <article
      onClick={onOpen}
      className="flex cursor-pointer flex-wrap items-center gap-4 rounded-[14px] bg-[#21e36c] px-4 py-5 text-black shadow-[5px_6px_0px_#000] transition hover:-translate-y-0.5 sm:px-5"
    >
      <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[8px] border border-black/60">
        <AlarmTypeIcon icon={alarm.icon} />
      </div>

      <div className="min-w-0 flex-1 sm:flex-none">
        <p className="text-[2rem] font-bold leading-none">{alarm.startTime}</p>
        <p className="mt-1 text-[1.2rem]">{alarm.name}</p>
      </div>

      <div className="flex w-full flex-wrap items-center justify-between gap-3 xl:ml-auto xl:w-auto xl:justify-end">
        <div className="flex flex-wrap items-center gap-2">
          {weekDays.map((day, index) => {
            const isActive = alarm.activeDays.includes(index);
            return (
              <button
                type="button"
                key={`${day}-${index}`}
                aria-pressed={isActive}
                onClick={(event) => {
                  event.stopPropagation();
                  onToggleDay(index);
                }}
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
          aria-pressed={alarm.enabled}
          onClick={(event) => {
            event.stopPropagation();
            onToggleEnabled();
          }}
          className="relative h-8 w-[52px] rounded-full border border-black/70 bg-[#061d11] transition"
        >
          <span
            className={`absolute top-1 h-6 w-6 rounded-full transition ${
              alarm.enabled ? "right-1 bg-[#22e36e]" : "left-1 bg-[#e5e5e5]"
            }`}
          />
        </button>
      </div>
    </article>
  );
}

export default function AlarmsPage() {
  const [alarmItems, setAlarmItems] = useState(initialAlarms);
  const [isAddAlarmOpen, setIsAddAlarmOpen] = useState(false);
  const [selectedAlarm, setSelectedAlarm] = useState<Alarm | null>(null);
  const [editingAlarm, setEditingAlarm] = useState<Alarm | null>(null);
  const [isSyncOpen, setIsSyncOpen] = useState(false);
  const [alarmFeedback, setAlarmFeedback] = useState<string | null>(null);
  const [monthMessage, setMonthMessage] = useState(false);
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

  useEffect(() => {
    if (!alarmFeedback) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setAlarmFeedback(null);
    }, 2200);

    return () => window.clearTimeout(timeoutId);
  }, [alarmFeedback]);

  useEffect(() => {
    if (!monthMessage) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setMonthMessage(false);
    }, 2200);

    return () => window.clearTimeout(timeoutId);
  }, [monthMessage]);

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

  function handleToggleDay(alarmId: string, dayIndex: number) {
    setAlarmItems((currentAlarms) =>
      currentAlarms.map((alarm) =>
        alarm.id !== alarmId
          ? alarm
          : {
              ...alarm,
              activeDays: alarm.activeDays.includes(dayIndex)
                ? alarm.activeDays.filter((currentDay) => currentDay !== dayIndex)
                : [...alarm.activeDays, dayIndex].sort((left, right) => left - right),
            },
      ),
    );
  }

  function handleToggleEnabled(alarmId: string) {
    setAlarmItems((currentAlarms) =>
      currentAlarms.map((alarm) =>
        alarm.id === alarmId ? { ...alarm, enabled: !alarm.enabled } : alarm,
      ),
    );
  }

  return (
    <main className="min-h-screen bg-[#112116] px-3 py-4 text-white sm:px-4 lg:px-8 lg:py-8 2xl:px-10">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-[1680px] flex-col overflow-hidden rounded-none border border-white/15 bg-[linear-gradient(90deg,#072414_0%,#0a2515_20%,#0a2415_55%,#082313_100%)] xl:min-h-[calc(100vh-4rem)] xl:flex-row">
        <aside className="flex w-full flex-col border-b border-white/75 px-4 py-5 sm:px-5 xl:w-[230px] xl:border-b-0 xl:border-r">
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
            <MenuItem label="Rutinas" icon={<ListIcon />} href="/routines" />
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/20 px-4 py-5 sm:px-6 xl:px-7">
            <div className="flex items-center gap-3">
              <AlarmGlyph />
              <h1 className="text-[2.1rem] font-bold">Mis Alarmas</h1>
            </div>

            <button
              type="button"
              onClick={() => {
                setEditingAlarm(null);
                setIsAddAlarmOpen(true);
              }}
              className="inline-flex h-11 items-center gap-3 rounded-[10px] border border-white/80 px-6 text-lg font-semibold text-white transition hover:bg-white/5"
            >
              <PlusIcon />
              Anadir Alarma
            </button>
          </header>

          <div className="flex flex-1 flex-col justify-between">
            <div className="space-y-5 px-4 py-8 sm:px-6 lg:py-12 xl:px-7 xl:py-20">
              {alarmItems.map((alarm) => (
                <AlarmCard
                  key={alarm.id}
                  alarm={alarm}
                  onOpen={() => setSelectedAlarm(alarm)}
                  onToggleDay={(dayIndex) => handleToggleDay(alarm.id, dayIndex)}
                  onToggleEnabled={() => handleToggleEnabled(alarm.id)}
                />
              ))}
            </div>

            <div className="border-t border-black/20 bg-[#21e36c] px-4 py-7 sm:px-6 xl:px-7">
              <div className="mx-auto flex w-full max-w-[610px] overflow-hidden rounded-[14px] border border-black/70 bg-[#21e36c] shadow-[5px_5px_0px_#000]">
                <Link
                  href="/alarms"
                  className="flex-1 bg-[#071d11] px-8 py-4 text-center text-lg font-semibold text-white"
                >
                  Hoy
                </Link>
                <Link
                  href="/alarms/week"
                  className="flex-1 px-8 py-4 text-center text-lg font-semibold text-black"
                >
                  Semana
                </Link>
                <button
                  type="button"
                  onClick={() => setMonthMessage(true)}
                  className="flex-1 border-l border-black/40 px-8 py-4 text-lg font-semibold text-black"
                >
                  Mes
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {isSyncOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 px-6"
          onClick={() => setIsSyncOpen(false)}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-[404px] rounded-[12px] bg-[#18e66b] p-6 text-black shadow-[0_22px_50px_rgba(0,0,0,0.35)]"
          >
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

      {selectedAlarm ? (
        <AlarmDetailsModal
          alarm={selectedAlarm}
          onClose={() => setSelectedAlarm(null)}
          onDelete={() => {
            setAlarmItems((currentAlarms) =>
              currentAlarms.filter((alarm) => alarm.id !== selectedAlarm.id),
            );
            setSelectedAlarm(null);
          }}
          onEdit={() => {
            setEditingAlarm(selectedAlarm);
            setSelectedAlarm(null);
            setIsAddAlarmOpen(true);
          }}
        />
      ) : null}

      {isAddAlarmOpen ? (
        <AddAlarmModal
          mode={editingAlarm ? "edit" : "create"}
          initialAlarm={editingAlarm}
          onClose={() => {
            setEditingAlarm(null);
            setIsAddAlarmOpen(false);
          }}
          onSave={(alarm) => {
            setIsAddAlarmOpen(false);

            if (editingAlarm) {
              setAlarmItems((currentAlarms) =>
                currentAlarms.map((currentAlarm) =>
                  currentAlarm.id === editingAlarm.id
                    ? { ...currentAlarm, ...alarm, icon: currentAlarm.icon, enabled: currentAlarm.enabled }
                    : currentAlarm,
                ),
              );
              setEditingAlarm(null);
              setAlarmFeedback("alarma editada");
              return;
            }

            setAlarmItems((currentAlarms) => [
              {
                ...alarm,
                id: alarm.id || `alarm-${Date.now()}`,
                icon: "sun",
                enabled: true,
              },
              ...currentAlarms,
            ]);
            setAlarmFeedback("alarma añadida");
          }}
        />
      ) : null}

      {alarmFeedback ? (
        <div className="fixed bottom-24 left-1/2 z-[60] -translate-x-1/2 rounded-[10px] bg-[#18e66b] px-6 py-3 text-base font-semibold text-black shadow-[0_16px_30px_rgba(0,0,0,0.35)]">
          {alarmFeedback}
        </div>
      ) : null}

      {monthMessage ? (
        <div className="fixed bottom-24 left-1/2 z-[60] -translate-x-1/2 rounded-[10px] bg-[#18e66b] px-6 py-3 text-base font-semibold text-black shadow-[0_16px_30px_rgba(0,0,0,0.35)]">
          no disponible aun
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
