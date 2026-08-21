import Calendar from "@/page/calendar";
import { CalendarEvent } from "@/types/event";

const getEvent = async (): Promise<CalendarEvent[]> => {
  const response = await fetch("http://localhost:5000/events");
  const result = await response.json();
  const data = result?.map((event: CalendarEvent) => ({
    ...event,
    date: new Date(event.date),
  }));
  return data;
};

export default async function CalendarPage() {
  const data = await getEvent();
  return (
    <>
      <Calendar events={data} />
    </>
  );
}
