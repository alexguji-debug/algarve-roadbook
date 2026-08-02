import React from "react";

// MAPA ESTÁTICO
const Map = ({ url }: { url: string }) => (
  <div className="mt-6 rounded-lg overflow-hidden shadow">
    <img src={url} className="w-full h-64 object-cover" />
  </div>
);

type Day = {
  date: string;
  title: string;
  image: string;
  map: string;
  items: string[];
  route: string[];
  description: string;
  tip: string;
  tide: string;
};

const DaySection = ({ day }: { day: Day }) => (
  <section className="mb-32">

    {/* HERO */}
    <div className="relative h-[75vh]">
      <img src={day.image} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/50 flex items-end">
        <div className="p-10 text-white max-w-4xl">
          <p className="uppercase tracking-widest text-sm mb-2">{day.date}</p>
          <h2 className="text-5xl font-serif">{day.title}</h2>
        </div>
      </div>
    </div>

    {/* CONTENIDO */}
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 mt-12 px-6">
      <div>
        <h3 className="text-xl font-semibold mb-4">Plan del día</h3>
        <ul className="space-y-2">
          {day.items.map((item, i) => (
            <li key={i}>• {item}</li>
          ))}
        </ul>

        <h3 className="text-xl font-semibold mt-8 mb-3">Qué vas a ver</h3>
        <p className="text-gray-700 leading-relaxed">{day.description}</p>

        <h3 className="text-xl font-semibold mt-8 mb-3">Consejos clave</h3>
        <p className="italic text-gray-600">{day.tip}</p>

        <h3 className="text-xl font-semibold mt-8 mb-3">Mareas y timing</h3>
        <p className="text-gray-700">{day.tide}</p>
      </div>

      <div>
        <div className="bg-[#f4f1ea] p-6 rounded-lg">
          <h3 className="text-sm uppercase tracking-wide mb-4">Ruta</h3>
          {day.route.map((r, i) => (
            <div key={i} className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-black rounded-full"></div>
              <span>{r}</span>
            </div>
          ))}
        </div>

        <Map url={day.map} />
      </div>
    </div>
  </section>
);

const days: Day[] = [
  {
    date: "16 Agosto",
    title: "Praia do Camilo & Lagos",
    image: "https://upload.wikimedia.org/wikipedia/commons/7/7f/Praia_do_Camilo%2C_Lagos%2C_Portugal.jpg",
    map: "https://staticmap.openstreetmap.de/staticmap.php?center=37.089,-8.669&zoom=12&size=600x300&markers=37.089,-8.669,red",
    items: [
      "09:00 Salida desde Turiscampo (10 min)",
      "09:15 Praia do Camilo",
      "Snorkel y paseo Ponta da Piedade",
      "13:00 Comida en camping",
      "19:00 Lagos",
      "21:00 Adega da Marina"
    ],
    route: ["Turiscampo", "Camilo", "Lagos"],
    description: "Praia do Camilo es una de las playas más espectaculares del Algarve, con acantilados dorados y agua cristalina perfecta para snorkel.",
    tip: "Llegar antes de las 10:00. Mirador imprescindible arriba.",
    tide: "Mejor con marea baja o media."
  },
  {
    date: "18 Agosto",
    title: "Porto de Mós",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3f/Praia_de_Porto_de_M%C3%B3s%2C_Lagos.jpg",
    map: "https://staticmap.openstreetmap.de/staticmap.php?center=37.094,-8.694&zoom=13&size=600x300&markers=37.094,-8.694,red",
    items: [
      "Mañana tranquila",
      "16:00 Playa",
      "20:30 Campimar"
    ],
    route: ["Camping", "Porto de Mós"],
    description: "Playa amplia y cómoda, ideal para familias y tardes relajadas.",
    tip: "Perfecta para descansar sin complicaciones.",
    tide: "Funciona en cualquier marea."
  },
  {
    date: "19 Agosto",
    title: "Sagres & Praia da Luz",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Cabo_de_Sao_Vicente%2C_Sagres.jpg",
    map: "https://staticmap.openstreetmap.de/staticmap.php?center=37.024,-8.938&zoom=10&size=600x300&markers=37.024,-8.938,red",
    items: [
      "Sagres",
      "Cabo San Vicente",
      "Luz",
      "Endless Summer"
    ],
    route: ["Camping", "Sagres", "Luz"],
    description: "Zona más salvaje del Algarve con acantilados espectaculares.",
    tip: "Mucho viento, no alargar demasiado.",
    tide: "Sin impacto relevante."
  },
  {
    date: "21 Agosto",
    title: "Ponta da Piedade en velero",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Ponta_da_Piedade_Lagos.jpg",
    map: "https://staticmap.openstreetmap.de/staticmap.php?center=37.091,-8.668&zoom=12&size=600x300&markers=37.091,-8.668,red",
    items: [
      "09:00 Marina Lagos",
      "Crucero Bom Dia",
      "A Forja",
      "Dona Ana"
    ],
    route: ["Marina", "Ponta da Piedade", "Dona Ana"],
    description: "El día más espectacular del viaje con vistas únicas desde el mar.",
    tip: "Llevar snorkel y bañador.",
    tide: "Depende del mar más que de la marea."
  }
];

export default function Page() {
  return (
    <div className="bg-white text-gray-900">
      <header className="h-screen relative">
        <img src="https://upload.wikimedia.org/wikipedia/commons/9/9f/Ponta_da_Piedade_Lagos.jpg" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-7xl font-serif">Algarve</h1>
            <p className="mt-4 text-xl">Roadbook Premium · 15–22 Agosto</p>
          </div>
        </div>
      </header>

      <main className="py-20">
        {days.map((d, i) => (
          <DaySection key={i} day={d} />
        ))}
      </main>
    </div>
  );
}