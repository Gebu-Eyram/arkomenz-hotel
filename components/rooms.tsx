"use client";

import React, { useEffect, useState } from "react";

type Room = {
  name: string;
  description: string;
  price: number;
  image: string;
};

const Rooms = () => {
  const rooms: Room[] = [
    {
      name: "Standard Room",
      description:
        "A comfortable room with a queen-sized bed and all standard amenities.",
      price: 270,
      image: "/rooms/standard.webp",
    },
    {
      name: "Deluxe Suite",
      description:
        "An elegant suite with a separate living area, king-sized bed, and premium amenities.",
      price: 300,
      image: "/rooms/deluxe.webp",
    },
    {
      name: "Executive Suite",
      description: "A cozy room with a single bed, perfect for solo travelers.",
      price: 320,
      image: "/rooms/standard.webp",
    },
  ];

  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  useEffect(() => {
    if (!selectedRoom) {
      document.body.style.overflow = "";
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedRoom(null);
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedRoom]);

  return (
    <section
      id="rooms"
      className="w-full scroll-mt-32 rounded-4xl bg-sky-50/40 py-20 sm:scroll-mt-40"
    >
      <div className=" font-sans max-w-7xl mx-auto px-6  sm:px-10">
        <h2 className="text-3xl lg:text-5xl text-center mb-10 text-gray-800">
          Rooms to match <span className="text-emerald-600">every</span> budget
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 w-full">
          {rooms.map((room) => (
            <RoomCard key={room.name} room={room} onSelect={setSelectedRoom} />
          ))}
        </div>

        {selectedRoom && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
            onClick={() => setSelectedRoom(null)}
          >
            <div
              className="relative w-full max-w-xl overflow-hidden rounded-xl bg-white shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close"
                className="absolute right-6 top-6 text-2xl text-gray-400 transition hover:text-gray-600"
                onClick={() => setSelectedRoom(null)}
              >
                ×
              </button>

              <div className="space-y-3 px-10 pt-10 pb-6">
                <img
                  src={selectedRoom.image}
                  alt={selectedRoom.name}
                  className="h-16 w-16 rounded-2xl object-cover"
                />
                <h2 className="text-xl font-semibold text-gray-900">
                  {selectedRoom.name}
                </h2>
                <p className="text-gray-600 ">{selectedRoom.description}</p>
              </div>
              <div className="py-2 px-4 border-t bg-gray-50">
                <button className="border block bg-emerald-600 text-sm p-3 px-4 w-fit ml-auto text-white rounded-full">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

const RoomCard = ({
  room,
  onSelect,
}: {
  room: Room;
  onSelect: (room: Room) => void;
}) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(room)}
      className="w-full text-left"
    >
      <div className="relative aspect-[5/4] overflow-hidden rounded-[24px]">
        <img
          src={room.image}
          alt={room.name}
          className="object-cover h-full w-full"
          // priority
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-medium ">{room.name}</h3>
        <p className="text-gray-800 text-sm">GHC{room.price}</p>
      </div>
    </button>
  );
};

export default Rooms;
