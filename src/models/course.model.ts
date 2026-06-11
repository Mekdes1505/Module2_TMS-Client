import { Temporal } from "@js-temporal/polyfill";

export type CourseStatus =
  | { status: "DRAFT"; createdBy: string; createdAt: Temporal.Instant }
  | { status: "PUBLISHED"; publishedAt: Temporal.Instant; syllabus: string }
  | { status: "ACTIVE"; enrolledCount: number; startDate: Temporal.PlainDate }
  | { status: "ARCHIVED"; archivedAt: Temporal.Instant; reason: string }
  | { status: "CANCELLED"; cancelledAt: Temporal.Instant; reason: string };
// src/models/course.model.ts


export interface Course {
  id: string;                // ✅ added
  title: string;
  capacity: number;
  startDate: Temporal.PlainDate;
}


export function describeCourse(status: CourseStatus): string {
  switch (status.status) {
    case "DRAFT":
      return `Draft created by ${status.createdBy} on ${status.createdAt.toString()}`;
    case "PUBLISHED":
      return `Published on ${status.publishedAt.toString()} with syllabus: ${status.syllabus}`;
    case "ACTIVE":
      return `Active with ${status.enrolledCount} students since ${status.startDate.toString()}`;
    case "ARCHIVED":
      return `Archived on ${status.archivedAt.toString()} (Reason: ${status.reason})`;
    case "CANCELLED":
      return `Cancelled on ${status.cancelledAt.toString()} (Reason: ${status.reason})`;
    default: {
      const _exhaustiveCheck: never = status;
      return _exhaustiveCheck;
    }
  }
}
