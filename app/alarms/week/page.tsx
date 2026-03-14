"use client";

import { AddAlarmModal, type EditableAlarm } from "@/app/components/add-alarm-modal";
import { AlarmDetailsModal } from "@/app/components/alarm-details-modal";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type CalendarEvent = {
  id: string;
  dayIndex: number;
  alarm: EditableAlarm;
};

const weekLabels = ["L", "MA", "MI", "J", "V"];
const hours = Array.from({ length: 18 }, (_, index) =>
  `${String(index + 6).padStart(2, "0")}:00`,
);
const initialCalendarEvents: CalendarEvent[] = [
  {
    id: "week-class",
    dayIndex: 0,
    alarm: {
      id: "week-class-alarm",
      name: "Clase",
      startTime: "07:00",
      endTime: "08:00",
      activeDays: [0],
      origin: "Casa",
      destination: "Universidad",
      sound: "Clasico",
      travelMinutes: 30,
    },
  },
  {
    id: "week-meeting",
    dayIndex: 1,
    alarm: {
      id: "week-meeting-alarm",
      name: "Reunion",
      startTime: "08:00",
      endTime: "09:00",
      activeDays: [1],
      origin: "Casa",
      destination: "Oficina",
      sound: "Por defecto",
      travelMinutes: 20,
    },
  },
  {
    id: "week-breakfast",
    dayIndex: 2,
    alarm: {
      id: "week-breakfast-alarm",
      name: "Desayuno",
      startTime: "07:00",
      endTime: "07:30",
      activeDays: [2],
      origin: "Casa",
      destination: "Cocina",
      sound: "Suave",
      travelMinutes: 5,
    },
  },
  {
    id: "week-alarm",
    dayIndex: 3,
    alarm: {
      id: "week-focus-alarm",
      name: "Alarma",
      startTime: "10:00",
      endTime: "10:30",
      activeDays: [3],
      origin: "Trabajo",
      destination: "Sala de juntas",
      sound: "Por defecto",
      travelMinutes: 15,
    },
  },
  {
    id: "week-study",
    dayIndex: 4,
    alarm: {
      id: "week-study-alarm",
      name: "Estudio",
      startTime: "09:00",
      endTime: "10:00",
      activeDays: [4],
      origin: "Casa",
      destination: "Biblioteca",
      sound: "Suave",
      travelMinutes: 35,
    },
  },
];

function addDays(date: Date, days: number) {
  const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() + days);
  return nextDate;
}

function getWeekStart(date: Date) {
  const weekStart = new Date(date);
  const currentDay = weekStart.getDay();
  const difference = currentDay === 0 ? -6 : 1 - currentDay;
  weekStart.setHours(0, 0, 0, 0);
  weekStart.setDate(weekStart.getDate() + difference);
  return weekStart;
}

function formatRangeLabel(weekDays: Date[]) {
  const firstDay = weekDays[0];
  const lastDay = weekDays[weekDays.length - 1];
  const monthFormatter = new Intl.DateTimeFormat("es-CO", { month: "long" });

  if (firstDay.getMonth() === lastDay.getMonth()) {
    return `${firstDay.getDate()} - ${lastDay.getDate()} de ${monthFormatter.format(firstDay)}`;
  }

  return `${firstDay.getDate()} de ${monthFormatter.format(firstDay)} - ${lastDay.getDate()} de ${monthFormatter.format(lastDay)}`;
}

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

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none">
      <path
        d={direction === "left" ? "m14.5 6-6 6 6 6" : "m9.5 6 6 6-6 6"}
        stroke="currentColor"
        strokeWidth="2"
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

function WeekCalendar({
  weekDays,
  title,
  isCurrentWeek,
  events,
  onPreviousWeek,
  onCurrentWeek,
  onNextWeek,
  onEventClick,
}: {
  weekDays: Date[];
  title: string;
  isCurrentWeek: boolean;
  events: CalendarEvent[];
  onPreviousWeek: () => void;
  onCurrentWeek: () => void;
  onNextWeek: () => void;
  onEventClick: (event: CalendarEvent) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h2 className="text-[2.4rem] font-bold leading-none lg:text-[3rem]">{title}</h2>
          <p className="mt-3 text-xl text-white/85 lg:text-2xl">{formatRangeLabel(weekDays)}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 self-start">
          <button
            type="button"
            aria-label="Semana anterior"
            onClick={onPreviousWeek}
            className="inline-flex h-12 w-12 items-center justify-center rounded-[10px] border border-white/80 text-white transition hover:bg-white/5"
          >
            <ChevronIcon direction="left" />
          </button>
          <button
            type="button"
            aria-label="Ir a la semana actual"
            onClick={onCurrentWeek}
            className={`inline-flex h-12 w-12 items-center justify-center rounded-[10px] border transition ${
              isCurrentWeek
                ? "border-[#21e36c] bg-[#21e36c] text-black"
                : "border-white/80 text-white hover:bg-white/5"
            }`}
          >
            <span className="h-3 w-3 rounded-full bg-current" />
          </button>
          <button
            type="button"
            aria-label="Semana siguiente"
            onClick={onNextWeek}
            className="inline-flex h-12 w-12 items-center justify-center rounded-[10px] border border-white/80 text-white transition hover:bg-white/5"
          >
            <ChevronIcon direction="right" />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-[16px] border border-black/70 bg-[#21e36c] text-black shadow-[5px_6px_0px_#000]">
        <div className="min-w-[820px]">
          <div className="grid grid-cols-[120px_repeat(5,minmax(140px,1fr))] border-b border-black/35 text-center text-lg font-bold">
            <div className="px-4 py-5 text-right">Hora</div>
            {weekDays.map((date, index) => (
              <div key={date.toISOString()} className="border-l border-black/35 px-3 py-5">
                {weekLabels[index]} {date.getDate()}
              </div>
            ))}
          </div>

          <div className="max-h-[560px] overflow-y-auto">
            {hours.map((hour) => (
              <div
                key={hour}
                className="grid min-h-[88px] grid-cols-[120px_repeat(5,minmax(140px,1fr))] border-b border-black/25 last:border-b-0"
              >
                <div className="flex items-center justify-end px-4 text-lg">{hour}</div>
                {weekDays.map((date, dayIndex) => {
                  const event = events.find(
                    (entry) => entry.dayIndex === dayIndex && entry.alarm.startTime === hour,
                  );

                  return (
                    <div
                      key={`${date.toISOString()}-${hour}`}
                      className="flex items-center border-l border-black/25 px-3 py-4"
                    >
                      {event ? (
                        <button
                          type="button"
                          onClick={() => onEventClick(event)}
                          className="w-full rounded-[10px] bg-[#071d11] px-4 py-3 text-center text-base font-semibold text-white transition hover:bg-[#0d2d1a]"
                        >
                          {event.alarm.name}
                        </button>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AlarmWeekPage() {
  const [weekEvents, setWeekEvents] = useState(initialCalendarEvents);
  const [isAddAlarmOpen, setIsAddAlarmOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [isSyncOpen, setIsSyncOpen] = useState(false);
  const [alarmFeedback, setAlarmFeedback] = useState<string | null>(null);
  const [monthMessage, setMonthMessage] = useState(false);
  const [showSyncSuccess, setShowSyncSuccess] = useState(false);
  const [weekOffset, setWeekOffset] = useState(0);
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

  const currentWeekStart = getWeekStart(new Date());
  const selectedWeekStart = addDays(currentWeekStart, weekOffset * 7);
  const selectedWeekDays = Array.from({ length: 5 }, (_, index) =>
    addDays(selectedWeekStart, index),
  );
  const weekTitle = weekOffset === 0 ? "Semana Actual" : "Vista Semanal";
  const visibleEvents = weekOffset === 0 ? weekEvents : [];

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
                setEditingEvent(null);
                setIsAddAlarmOpen(true);
              }}
              className="inline-flex h-11 items-center gap-3 rounded-[10px] border border-white/80 px-6 text-lg font-semibold text-white transition hover:bg-white/5"
            >
              <PlusIcon />
              Anadir Alarma
            </button>
          </header>

          <div className="flex flex-1 flex-col justify-between">
            <div className="px-4 py-8 sm:px-6 lg:py-12 xl:px-7">
              <WeekCalendar
                weekDays={selectedWeekDays}
                title={weekTitle}
                isCurrentWeek={weekOffset === 0}
                events={visibleEvents}
                onPreviousWeek={() => setWeekOffset((currentValue) => currentValue - 1)}
                onCurrentWeek={() => setWeekOffset(0)}
                onNextWeek={() => setWeekOffset((currentValue) => currentValue + 1)}
                onEventClick={setSelectedEvent}
              />
            </div>

            <div className="border-t border-black/20 bg-[#21e36c] px-4 py-7 sm:px-6 xl:px-7">
              <div className="mx-auto flex w-full max-w-[610px] overflow-hidden rounded-[14px] border border-black/70 bg-[#21e36c] shadow-[5px_5px_0px_#000]">
                <Link
                  href="/alarms"
                  className="flex-1 px-8 py-4 text-center text-lg font-semibold text-black"
                >
                  Hoy
                </Link>
                <Link
                  href="/alarms/week"
                  className="flex-1 bg-[#071d11] px-8 py-4 text-center text-lg font-semibold text-white"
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

      {selectedEvent ? (
        <AlarmDetailsModal
          alarm={selectedEvent.alarm}
          onClose={() => setSelectedEvent(null)}
          onDelete={() => {
            setWeekEvents((currentEvents) =>
              currentEvents.filter((event) => event.id !== selectedEvent.id),
            );
            setSelectedEvent(null);
          }}
          onEdit={() => {
            setEditingEvent(selectedEvent);
            setSelectedEvent(null);
            setIsAddAlarmOpen(true);
          }}
        />
      ) : null}

      {isAddAlarmOpen ? (
        <AddAlarmModal
          mode={editingEvent ? "edit" : "create"}
          initialAlarm={editingEvent?.alarm ?? null}
          onClose={() => {
            setEditingEvent(null);
            setIsAddAlarmOpen(false);
          }}
          onSave={(alarm) => {
            setIsAddAlarmOpen(false);

            if (editingEvent) {
              setWeekEvents((currentEvents) =>
                currentEvents.map((currentEvent) =>
                  currentEvent.id === editingEvent.id
                    ? { ...currentEvent, alarm }
                    : currentEvent,
                ),
              );
              setEditingEvent(null);
              setAlarmFeedback("alarma editada");
              return;
            }

            setWeekEvents((currentEvents) => [
              ...currentEvents,
              {
                id: `week-event-${Date.now()}`,
                dayIndex: 0,
                alarm: {
                  ...alarm,
                  id: alarm.id || `alarm-${Date.now()}`,
                },
              },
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
