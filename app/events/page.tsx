import React from "react";
import EventCard from "../components/event_card";

const Events = () => {
    return (
        <div className="content-container bg-bg flex flex-col m-auto">
            <h1 className="header-one">
                Events
            </h1>
            <div className="w-full flex flex-row justify-between">
                <EventCard />
                <EventCard />
            </div>
        </div>
    )
}

export default Events;