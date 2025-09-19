// React Context for events list state shared across Home stack
import React, { createContext, useContext, useState, ReactNode } from "react";
import { EventModel } from "../app/home/models/EventsModel";


interface EventContextType {
    events: EventModel[];
    setEvents: (e: EventModel[]) => void;
}

const EventContext = createContext<EventContextType | undefined>(undefined);

export const EventProvider = ({ children }: { children: ReactNode }) => {
    // Holds the events list for consumers under Home
    const [events, setEvents] = useState<EventModel[]>([]);

    return (
        <EventContext.Provider value={{ events, setEvents }}>
            {children}
        </EventContext.Provider>
    );
};

export const useEvents = () => {
    // Hook to access events context with guard
    const context = useContext(EventContext);
    if (!context) throw new Error("useEvents must be used inside EventProvider");
    return context;
};
