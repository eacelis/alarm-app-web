"use client";

import { AddRoutineModal, type RoutineDraft } from "@/app/components/add-routine-modal";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Routine = RoutineDraft;

const routines: Routine[] = [
  {
    id: "meditar",
    name: "Meditar",
    minutes: 20,
    activeDays: [0, 1, 2, 3, 4, 5, 6],
    enabled: true,
  },
  {
    id: "leer",
    name: "Leer",
    minutes: 60,
    activeDays: [0, 1, 3, 4, 5, 6],
    enabled: false,
  },
  {
    id: "trotar",
    name: "Trotar",
    minutes: 30,
    activeDays: [0, 2, 3, 5, 6],
    enabled: false,
  },
];

const dayLabels = ["L", "MA", "MI", "J", "V", "S", "D"];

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

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path
        d="m5 12 4.2 4.2L19 6.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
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

function RoutineCard({
  routine,
  onToggle,
}: {
  routine: Routine;
  onToggle: () => void;
}) {
  return (
    <article className="flex items-center gap-4 rounded-[14px] bg-[#21e36c] px-4 py-5 text-black shadow-[5px_6px_0px_#000] sm:px-5">
      <div className="min-w-0 flex-1">
        <p className="text-[1.9rem] font-bold leading-none">{routine.name}</p>
        <p className="mt-2 text-[1.3rem] text-black/50">{routine.minutes} min</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {dayLabels.map((day, index) => {
            const isActive = routine.activeDays.includes(index);
            return (
              <span
                key={`${routine.id}-${day}-${index}`}
                className={`flex h-8 min-w-8 items-center justify-center rounded-full border border-black px-2 text-sm font-semibold ${
                  isActive ? "bg-[#061d11] text-white" : "bg-transparent text-black"
                }`}
              >
                {day}
              </span>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        aria-pressed={routine.enabled}
        onClick={onToggle}
        className={`flex h-10 w-10 items-center justify-center rounded-[8px] border border-black/20 transition ${
          routine.enabled ? "bg-[#061d11] text-white" : "bg-[#102417] text-transparent"
        }`}
      >
        <CheckIcon />
      </button>
    </article>
  );
}

export default function RoutinesPage() {
  const [routineItems, setRoutineItems] = useState(routines);
  const [isAddRoutineOpen, setIsAddRoutineOpen] = useState(false);
  const [isSyncOpen, setIsSyncOpen] = useState(false);
  const [routineFeedback, setRoutineFeedback] = useState<string | null>(null);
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
    if (!routineFeedback) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setRoutineFeedback(null);
    }, 2200);

    return () => window.clearTimeout(timeoutId);
  }, [routineFeedback]);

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

  function handleToggleRoutine(routineId: string) {
    setRoutineItems((currentRoutines) =>
      currentRoutines.map((routine) =>
        routine.id === routineId ? { ...routine, enabled: !routine.enabled } : routine,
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
            <MenuItem label="Alarmas" icon={<AlarmGlyph />} href="/alarms" />
            <MenuItem label="Rutinas" icon={<ListIcon />} active />
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/20 px-4 py-5 sm:px-6 xl:px-7">
            <div className="flex items-center gap-3">
              <ListIcon />
              <h1 className="text-[2.1rem] font-bold">Mis Rutinas</h1>
            </div>

            <button
              type="button"
              onClick={() => setIsAddRoutineOpen(true)}
              className="inline-flex h-11 items-center gap-3 rounded-[10px] border border-white/80 px-6 text-lg font-semibold text-white transition hover:bg-white/5"
            >
              <PlusIcon />
              Anadir Rutina
            </button>
          </header>

          <div className="flex-1 px-4 py-8 sm:px-6 lg:py-12 xl:px-7">
            <div className="space-y-5">
              {routineItems.map((routine) => (
                <RoutineCard
                  key={routine.id}
                  routine={routine}
                  onToggle={() => handleToggleRoutine(routine.id)}
                />
              ))}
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

      {isAddRoutineOpen ? (
        <AddRoutineModal
          onClose={() => setIsAddRoutineOpen(false)}
          onSave={(routine) => {
            setRoutineItems((currentRoutines) => [routine, ...currentRoutines]);
            setIsAddRoutineOpen(false);
            setRoutineFeedback("rutina añadida");
          }}
        />
      ) : null}

      {routineFeedback ? (
        <div className="fixed bottom-24 left-1/2 z-[60] -translate-x-1/2 rounded-[10px] bg-[#18e66b] px-6 py-3 text-base font-semibold text-black shadow-[0_16px_30px_rgba(0,0,0,0.35)]">
          {routineFeedback}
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
