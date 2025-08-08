"use client";
import { useMemo, useState } from "react";
import { format, addDays, isAfter, isBefore } from "date-fns";
import { fr } from "date-fns/locale";

const SITE = {
  name: "La Hulotte",
  baseline: "Gîte à Reyniès — réservez en direct",
  address: "3 rue Alsace Lorraine, 82370 Reyniès, France",
  phone: "06 36 64 18 70 / 06 14 34 86 52",
  email: "gitelahulotte82@gmail.com",
  nightlyLow: 75,
  nightlyHigh: 95,
  minNights: 1, // 1 nuit = pas de durée mini perceptible pour l'utilisateur
  highSeason: { startMonth: 7, endMonth: 8 }, // Juillet-Août
  depositRate: 0.30,
};

function isHighSeason(date) {
  const m = date.getMonth() + 1;
  return m >= SITE.highSeason.startMonth && m <= SITE.highSeason.endMonth;
}

function pricePerNight(date) {
  return isHighSeason(date) ? SITE.nightlyHigh : SITE.nightlyLow;
}

function eachDay(start, end) {
  const d = [];
  let cur = new Date(start);
  while (cur < end) {
    d.push(new Date(cur));
    cur.setDate(cur.getDate() + 1);
  }
  return d;
}

export default function Home() {
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState(2);
  const [message, setMessage] = useState("");
  const arrivalDate = arrival ? new Date(arrival) : null;
  const departureDate = departure ? new Date(departure) : null;

  const nights = useMemo(() => {
    if (!arrivalDate || !departureDate) return 0;
    const diff = (departureDate - arrivalDate) / (1000 * 60 * 60 * 24);
    return Math.max(0, Math.floor(diff));
  }, [arrival, departure]);

  const total = useMemo(() => {
    if (!arrivalDate || !departureDate || nights < SITE.minNights) return 0;
    const days = eachDay(arrivalDate, departureDate);
    return days.reduce((sum, d) => sum + pricePerNight(d), 0);
  }, [arrival, departure, nights]);

  const deposit = Math.round(total * SITE.depositRate);
  const canBook = arrivalDate && departureDate && nights >= SITE.minNights && total > 0;

  const onSubmit = async (e) => {
    e.preventDefault();
    alert(
      `Demande envoyée !\n` +
      `Arrivée: ${format(new Date(arrival), "dd MMM yyyy", { locale: fr })}\n` +
      `Départ: ${format(new Date(departure), "dd MMM yyyy", { locale: fr })}\n` +
      `Voyageurs: ${guests}\n` +
      `Montant total: ${total} €\n` +
      `Acompte (30%): ${deposit} €\n` +
      `Un email sera envoyé à ${SITE.email}.`
    );
    // Étape 2 : envoyer réellement un email via une API route / service (Resend / Mailgun)
  };

  return (
    <main className="min-h-screen bg-white">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="font-semibold text-xl">{SITE.name}</div>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#gite" className="hover:underline">Le gîte</a>
            <a href="#dispos" className="hover:underline">Disponibilités</a>
            <a href="#tarifs" className="hover:underline">Tarifs</a>
            <a href="#avis" className="hover:underline">Avis</a>
            <a href="#acces" className="hover:underline">Accès</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
          <a href="#dispos" className="btn btn-primary">Réserver</a>
        </div>
      </header>

      <section className="relative">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 px-4 py-12">
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              {SITE.baseline}
            </h1>
            <p className="mt-4 text-lg opacity-80">
              Confort moderne, jardin et calme. Idéal pour 2 à 4 personnes.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a href="#dispos" className="btn btn-primary">Réserver</a>
              <a href="#gite" className="inline-flex items-center gap-2 text-sm underline">En savoir plus</a>
            </div>
            <div className="mt-6 flex flex-col gap-2 text-sm opacity-80">
              <div>📍 {SITE.address}</div>
              <div>📞 {SITE.phone}</div>
              <div>✉️ {SITE.email}</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow bg-neutral-200" />
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow bg-neutral-200" />
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow bg-neutral-200" />
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow bg-neutral-200" />
          </div>
        </div>
      </section>

      <section id="dispos" className="border-t bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4 py-10">
          <div className="grid md:grid-cols-3 gap-6 items-start">
            <div className="md:col-span-2 card p-6">
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-xl font-semibold">Vérifier les disponibilités</h2>
              </div>
              <form onSubmit={onSubmit} className="grid gap-4">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium">Arrivée</label>
                    <input type="date" value={arrival} onChange={(e)=>setArrival(e.target.value)} className="w-full mt-1 rounded-lg border px-3 py-2"/>
                  </div>
                  <div>
                    <label className="block text-sm font-medium">Départ</label>
                    <input type="date" value={departure} onChange={(e)=>setDeparture(e.target.value)} className="w-full mt-1 rounded-lg border px-3 py-2"/>
                  </div>
                  <div>
                    <label className="block text-sm font-medium">Voyageurs</label>
                    <input type="number" min="1" value={guests} onChange={(e)=>setGuests(parseInt(e.target.value||"1"))} className="w-full mt-1 rounded-lg border px-3 py-2"/>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-sm opacity-80">Prix estimé pour le séjour :</div>
                  <div className="text-2xl font-bold">{total ? `${total} €` : "—"}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex flex-col text-sm">
                    <span>Acompte (30%): {total ? `${deposit} €` : "—"}</span>
                  </div>
                  <button className="btn btn-primary" disabled={!canBook} type="submit">Demander à réserver</button>
                </div>
                <p className="text-xs opacity-70">Le paiement en ligne (Stripe) et la synchro calendriers (iCal) seront ajoutés après mise en ligne.</p>
              </form>
            </div>
            <div className="card p-6 space-y-3">
              <div className="font-semibold">Contact direct</div>
              <div className="text-sm opacity-80">Une question avant de réserver ?</div>
              <div className="text-sm">📞 {SITE.phone}</div>
              <div className="text-sm">✉️ {SITE.email}</div>
              <div className="text-sm">📍 {SITE.address}</div>
            </div>
          </div>
        </div>
      </section>

      <section id="gite">
        <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Le gîte</h2>
            <p>96 m², grande pièce de vie, une chambre, cuisine équipée, salle d'eau, terrasse ombragée. Jardinet et parking.</p>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              <li>• 1 lit queen + canapé-lit</li>
              <li>• Cuisine équipée</li>
              <li>• Wi‑Fi haut débit</li>
              <li>• Climatisation</li>
              <li>• Parking gratuit</li>
              <li>• Lave-linge</li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow bg-neutral-200" />
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow bg-neutral-200" />
          </div>
        </div>
      </section>

      <section id="tarifs" className="bg-neutral-50 border-y">
        <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-6">
          <div className="card p-6 space-y-2">
            <div className="text-sm opacity-60">Basse saison</div>
            <div className="text-3xl font-bold">{SITE.nightlyLow}€</div>
            <div className="text-sm opacity-60">/ nuit</div>
          </div>
          <div className="card p-6 space-y-2">
            <div className="text-sm opacity-60">Haute saison</div>
            <div className="text-3xl font-bold">{SITE.nightlyHigh}€</div>
            <div className="text-sm opacity-60">/ nuit (juil-août)</div>
          </div>
          <div className="card p-6 space-y-2">
            <div className="text-sm opacity-60">Acompte</div>
            <div className="text-3xl font-bold">30%</div>
            <div className="text-sm opacity-60">via Stripe (étape 2)</div>
          </div>
        </div>
      </section>

      <section id="avis">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <h2 className="text-2xl font-semibold mb-6">Ils ont adoré</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {["Séjour parfait, hôtes adorables !", "Cadre paisible et gîte impeccable.", "On reviendra l'été prochain !"].map((txt, i) => (
              <div key={i} className="card p-6">
                <div className="text-yellow-500">★★★★★</div>
                <div className="text-sm mt-2">{txt}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="acces" className="bg-neutral-50 border-y">
        <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-2xl font-semibold mb-3">Accès</h2>
            <p className="opacity-80 text-sm">À 10 minutes de Montauban, 45 minutes de Toulouse. Gare Montauban, A20 sortie 66.</p>
            <ul className="list-disc pl-5 text-sm mt-3 space-y-1">
              <li>Arrivée autonome (boîte à clés)</li>
              <li>Arrivée: 16h — Départ: 10h</li>
              <li>Règlement intérieur: non-fumeur, pas de fêtes</li>
            </ul>
          </div>
          <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow bg-neutral-200 flex items-center justify-center">
            <span className="text-sm opacity-70">(Intégrer ici une carte Google Maps)</span>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Nous contacter</h2>
            <form onSubmit={(e)=>{e.preventDefault(); window.location.href=`mailto:${SITE.email}`}} className="space-y-3">
              <div>
                <label className="block text-sm font-medium">Nom</label>
                <input className="w-full mt-1 rounded-lg border px-3 py-2" required/>
              </div>
              <div>
                <label className="block text-sm font-medium">Email</label>
                <input type="email" className="w-full mt-1 rounded-lg border px-3 py-2" required/>
              </div>
              <div>
                <label className="block text-sm font-medium">Message</label>
                <textarea rows={4} className="w-full mt-1 rounded-lg border px-3 py-2" required/>
              </div>
              <button className="btn btn-outline">Envoyer</button>
            </form>
          </div>
          <div className="space-y-2 text-sm">
            <div className="font-semibold">{SITE.name}</div>
            <div>📍 {SITE.address}</div>
            <div>📞 {SITE.phone}</div>
            <div>✉️ {SITE.email}</div>
            <div className="pt-4 text-xs opacity-70">
              <a href="/mentions-legales" className="underline">Mentions légales</a> · <a href="/cgv" className="underline">CGV</a> · <a href="/confidentialite" className="underline">Politique de confidentialité</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-8 text-sm flex flex-col md:flex-row items-center justify-between gap-3">
          <div>© {new Date().getFullYear()} {SITE.name}</div>
          <div className="opacity-70">
            <a href="/mentions-legales" className="underline">Mentions légales</a> • <a href="/cgv" className="underline">CGV</a> • <a href="/confidentialite" className="underline">Politique de confidentialité</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
