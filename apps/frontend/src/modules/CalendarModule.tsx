import { FormEvent, useMemo, useState } from "react";

type CalendarEvent = {
  id: string;
  title: string;
  type: string;
  startDate: string;
  endDate: string;
  tags: string;
  notes: string;
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

function buildMonthGrid(year: number, month: number) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startOffset = firstDay.getDay();
  const totalDays = lastDay.getDate();
  const cells = [] as { date: Date | null; key: string }[];

  for (let i = 0; i < startOffset; i += 1) {
    cells.push({ date: null, key: `empty-${i}` });
  }

  for (let day = 1; day <= totalDays; day += 1) {
    const date = new Date(year, month, day);
    cells.push({ date, key: date.toISOString() });
  }

  return cells;
}

function toDateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

export default function CalendarModule() {
  const today = new Date();
  const [activeMonth, setActiveMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [events, setEvents] = useState<CalendarEvent[]>([
    {
      id: "event_1",
      title: "Leonid watch",
      type: "Meteor",
      startDate: "2026-11-17",
      endDate: "2026-11-17",
      tags: "research",
      notes: ""
    },
    {
      id: "event_2",
      title: "Saturn opposition",
      type: "Transit",
      startDate: "2026-09-02",
      endDate: "2026-09-02",
      tags: "planetary",
      notes: ""
    }
  ]);

  const [draft, setDraft] = useState({
    title: "",
    type: "Meteor",
    startDate: "",
    endDate: "",
    tags: "",
    notes: ""
  });

  const monthLabel = `${MONTHS[activeMonth.getMonth()]} ${activeMonth.getFullYear()}`;

  const calendarCells = useMemo(() => {
    return buildMonthGrid(activeMonth.getFullYear(), activeMonth.getMonth());
  }, [activeMonth]);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    for (const event of events) {
      const dayKey = event.startDate;
      if (!map.has(dayKey)) {
        map.set(dayKey, []);
      }
      map.get(dayKey)!.push(event);
    }
    return map;
  }, [events]);

  const upcoming = useMemo(() => {
    return [...events].sort((a, b) => a.startDate.localeCompare(b.startDate)).slice(0, 6);
  }, [events]);

  function changeMonth(offset: number) {
    setActiveMonth(new Date(activeMonth.getFullYear(), activeMonth.getMonth() + offset, 1));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!draft.title.trim() || !draft.startDate) {
      return;
    }

    const newEvent: CalendarEvent = {
      id: `event_${Date.now()}`,
      title: draft.title.trim(),
      type: draft.type,
      startDate: draft.startDate,
      endDate: draft.endDate || draft.startDate,
      tags: draft.tags,
      notes: draft.notes
    };

    setEvents((current) => [newEvent, ...current]);
    setDraft({ title: "", type: draft.type, startDate: "", endDate: "", tags: "", notes: "" });
  }

  return (
    <div className="grid grid--two">
      <section className="panel panel--wide">
        <div className="calendar__toolbar">
          <div>
            <h2>Calendar</h2>
            <div className="calendar__subtitle">Teams-style month view with live events</div>
          </div>
          <div className="calendar__controls">
            <button type="button" onClick={() => changeMonth(-1)}>
              Prev
            </button>
            <span className="calendar__month">{monthLabel}</span>
            <button type="button" onClick={() => changeMonth(1)}>
              Next
            </button>
          </div>
        </div>
        <div className="calendar">
          <div className="calendar__weekdays">
            {WEEKDAYS.map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>
          <div className="calendar__grid">
            {calendarCells.map((cell) => {
              if (!cell.date) {
                return <div className="calendar__cell calendar__cell--empty" key={cell.key}></div>;
              }
              const dateKey = toDateKey(cell.date);
              const dayEvents = eventsByDate.get(dateKey) ?? [];
              const isToday = dateKey === toDateKey(today);
              return (
                <div className="calendar__cell" key={cell.key}>
                  <div className={`calendar__date ${isToday ? "calendar__date--today" : ""}`}>
                    {cell.date.getDate()}
                  </div>
                  <div className="calendar__events">
                    {dayEvents.slice(0, 3).map((dayEvent) => (
                      <div className="calendar__event" key={dayEvent.id}>
                        <span>{dayEvent.title}</span>
                        <span className="calendar__event-tag">{dayEvent.type}</span>
                      </div>
                    ))}
                    {dayEvents.length > 3 && (
                      <div className="calendar__more">+{dayEvents.length - 3} more</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="panel">
        <h2>Filters</h2>
        <div className="filter-group">
          <label>
            Type
            <select value={draft.type} onChange={(event) => setDraft({ ...draft, type: event.target.value })}>
              <option>Meteor</option>
              <option>Transit</option>
              <option>Field Session</option>
              <option>Observation</option>
            </select>
          </label>
          <label>
            Date Range
            <input type="date" />
          </label>
          <label>
            Tag
            <input type="text" placeholder="personal, research" />
          </label>
        </div>
      </section>

      <section className="panel">
        <h2>Upcoming Events</h2>
        <ul className="list">
          {upcoming.map((event) => (
            <li key={event.id}>
              {event.title} - {event.startDate}
            </li>
          ))}
        </ul>
      </section>

      <section className="panel panel--wide">
        <h2>Event Editor</h2>
        <form className="form-grid" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Event title"
            value={draft.title}
            onChange={(event) => setDraft({ ...draft, title: event.target.value })}
          />
          <div className="calendar__row">
            <input
              type="date"
              value={draft.startDate}
              onChange={(event) => setDraft({ ...draft, startDate: event.target.value })}
            />
            <input
              type="date"
              value={draft.endDate}
              onChange={(event) => setDraft({ ...draft, endDate: event.target.value })}
            />
          </div>
          <input
            type="text"
            placeholder="Tags"
            value={draft.tags}
            onChange={(event) => setDraft({ ...draft, tags: event.target.value })}
          />
          <textarea
            placeholder="Notes"
            value={draft.notes}
            onChange={(event) => setDraft({ ...draft, notes: event.target.value })}
          ></textarea>
          <button className="primary" type="submit">
            Add Event
          </button>
        </form>
      </section>
    </div>
  );
}
