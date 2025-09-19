// Provides mocked Events API: returns a paginated-like list of events after delay
// api/events.ts
import moment from "moment";
import { EventModel } from "../app/home/models/EventsModel";

export const getEventsApi = async (): Promise<EventModel[]> => {
    // Returns a mock list of future events after ~1s delay
    // simulate 200 events
    const data: EventModel[] = Array.from({ length: 200 }, (_, i) => ({
        id: i + 1,
        title: `Event ${i + 1}`,
        date: moment.utc(new Date()).add(i, "days").format("YYYY-MM-DD"),
        description: `This is the description for event ${i + 1}`,
    }));

    return new Promise((resolve) => setTimeout(() => resolve(data), 1000));
};
