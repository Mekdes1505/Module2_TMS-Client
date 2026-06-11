"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.describeCourse = describeCourse;
function describeCourse(status) {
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
            const _exhaustiveCheck = status;
            return _exhaustiveCheck;
        }
    }
}
