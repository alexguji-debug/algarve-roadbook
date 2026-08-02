import React from "react";

type Day = {
  date: string;
  title: string;
  image: string;
  items: string[];
  route: string[];
  tip: string;
  featured?: boolean;
};

const Section = ({ day }: { day: Day }) => (
  <section className={`mb-24 ${day.featured ? "md:scale-105" : ""}`}>
    <div className="relative">
      <img
        src={day.image}
        className={`w-full ${day.featured ? "h-[500px]" : "h-[380px]"} object-cover`}
      />
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-8">
        <h2 className="text-white text-4xl md:text-5xl font-serif tracking-wide">
          {day.title}
        </h2>
        <p className="text-white/80 text-sm mt-1">{day.date}</p>
      </div>
    </div>

    <div className="grid md:grid-cols-3 gap-8 mt-8">
      <div className="md:col-span-2 text-base leading-relaxed">
        <ul className="space-y-3">
          {day.items.map((it, i) => (
            <li key={i} className="flex gap-2">
              <span>•</span>
              <span>{it}</span>
            </li>
          ))}
        </ul>

        <p className="mt-6 italic text-gray-600">{day.tip}</p>
      </div>

      <div className="bg-[#f5f3ef] p-5 rounded-xl shadow-sm">
        <h3 className="text-sm font-semibold mb-3 tracking-wide text-gray-700">
          ROUTE
        </h3>
        <div className="space-y-2 text-sm">
          {day.route.map((s, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-2 h-2 bg-black rounded-full" />
              <span>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const days: Day[] = [
  {
    date: "15 AUG",
    title: "Arrival · Turiscampo",
    image: "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a",
    items: [
      "17:00 Check-in Turiscampo",
      "18:00 Intermarché Lagos",
      "20:30 Dinner at camping"
    ],
    route: ["Camping", "Intermarché"],
    tip: "Start the trip slowly."
  },
  {
    date: "16 AUG",
    title: "Praia do Camilo · Lagos",
    image: "https://images.unsplash.com/photo-1549880181-56a44cf4a9a5",
    items: [
      "09:00 Departure",
      "Praia do Camilo",
      "Snorkel & walk",
      "Lunch camping",
      "19:00 Lagos",
      "21:00 Adega da Marina"
    ],
    route: ["Camping", "Camilo", "Lagos"],
    tip: "Arrive early.",
  },
  {
    date: "17 AUG",
    title: "Slide & Splash",
    image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3",
    items: [
      "09:15 Departure",
      "10–18 Park",
      "Lunch",
      "Return",
      "Dinner camping"
    ],
    route: ["Camping", "Park"],
    tip: "Go early to slides."
  },
  {
    date: "18 AUG",
    title: "Porto de Mós",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    items: [
      "Morning rest",
      "16:00 Beach",
      "20:30 Campimar"
    ],
    route: ["Camping", "Porto de Mós"],
    tip: "Relax day."
  },
  {
    date: "19 AUG",
    title: "Sagres · Luz",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    items: [
      "Sagres",
      "Cabo San Vicente",
      "Luz",
      "Endless Summer"
    ],
    route: ["Camping", "Sagres", "Luz"],
    tip: "Windy area."
  },
  {
    date: "20 AUG",
    title: "Três Irmãos",
    image: "https://images.unsplash.com/photo-1493558103817-58b2924bce98",
    items: [
      "Beach",
      "Caves",
      "Caniço",
      "Alvor"
    ],
    route: ["Camping", "Três Irmãos"],
    tip: "Low tide best."
  },
  {
    date: "21 AUG",
    title: "Boat · Dona Ana",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
    items: [
      "Boat tour",
      "Lunch A Forja",
      "Dona Ana"
    ],
    route: ["Marina", "Ponta"],
    featured: true,
    tip: "Best day."
  }
];

export default function Page() {
  return (
    <div className="bg-white text-gray-900">
      <header className="h-[60vh] relative">
        <img
          src="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-6xl font-serif">Algarve</h1>
            <p>15 — 22 August · Travel Roadbook</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-16">
        {days.map((d, i) => (
          <Section key={i} day={d} />
        ))}
      </main>
    </div>
  );
}