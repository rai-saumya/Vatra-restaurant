"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/lib/content";

const times = ["18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"];
const field =
  "mt-0.5 block h-7 w-full appearance-none bg-transparent text-lg text-white scheme-dark focus-visible:outline-none";
const box = "block bg-char px-5 py-3 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-flame";

/** Local yyyy-mm-dd. toISOString() would give the wrong day near midnight. */
const isoDay = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);

export function BookingBar() {
  const [today, setToday] = useState("");
  const [date, setDate] = useState("");
  const [summary, setSummary] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const now = isoDay(new Date());
    setToday(now);
    setDate(now);
  }, []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const day = new Date(`${data.get("date")}T12:00:00`).toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
    setSummary(`${data.get("guests")} on ${day} at ${data.get("time")}`);
    dialog.current?.showModal();
  };

  return (
    <div id="book" className="bg-soot py-4">
      <form onSubmit={submit} className="wrap grid grid-cols-2 gap-2 lg:grid-cols-4">
        <label className={`${box} max-lg:col-span-2`}>
          <span className="block text-base leading-tight">Date</span>
          <input type="date" name="date" required min={today} value={date} onChange={(e) => setDate(e.target.value)} className={field} />
        </label>
        <label className={box}>
          <span className="block text-base leading-tight">Time</span>
          <select name="time" defaultValue="19:30" className={field}>
            {times.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className={box}>
          <span className="block text-base leading-tight">Table for</span>
          <select name="guests" defaultValue="2 guests" className={field}>
            <option>1 guest</option>
            {[2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n}>{n} guests</option>
            ))}
          </select>
        </label>
        <button type="submit" className="btn min-h-14 max-lg:col-span-2">
          Book a table
        </button>
      </form>

      <dialog ref={dialog} aria-labelledby="booked" className="m-auto w-[min(30rem,calc(100vw-2.5rem))] bg-ash p-8 text-soot backdrop:bg-soot/80 sm:p-10">
        <h2 id="booked" className="font-display text-5xl leading-none">
          {summary}
        </h2>
        <p className="mt-5">
          This is where {site.name} would confirm your table. It is a concept restaurant, so nothing has been booked.
        </p>
        <button type="button" className="btn mt-7" onClick={() => dialog.current?.close()}>
          Close
        </button>
      </dialog>
    </div>
  );
}
