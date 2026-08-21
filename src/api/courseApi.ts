// api/courseApi.ts

import { api } from "./axios";
import type { CalendarEvent } from "@/types/event";
import type { Course } from "@/types/course";

type CalendarEventResponse = Omit<CalendarEvent, "date"> & { date: string };

export const getCourses = async (): Promise<Course[]> => {
  const response = await api.get<Course[]>("/courses");
  return response.data;
};

export const getEvent = async (): Promise<CalendarEvent[]> => {
  const response = await api.get<CalendarEventResponse[]>("/events");

  return response.data.map((event) => ({
    ...event,
    date: new Date(event.date),
  }));
};

