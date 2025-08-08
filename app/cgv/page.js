export const metadata = {
  title: "Conditions Générales de Vente — La Hulotte",
};

export default function Page() {
  return (
    <main className="max-w-4xl mx-auto p-6 space-y-4 text-sm">
      <h1 className="text-2xl font-bold mb-4">Conditions Générales de Vente</h1>
      <div className="prose prose-sm max-w-none"><p>Les présentes conditions s'appliquent à toute réservation effectuée auprès du gîte La Hulotte.</p>
<ul>
  <li><strong>Réservation :</strong> Validation après réception d'un acompte de 30% via paiement sécurisé (Stripe lors de l'étape 2).</li>
  <li><strong>Annulation :</strong> Remboursement intégral si annulation plus de 30 jours avant l'arrivée. Aucun remboursement à moins de 30 jours.</li>
  <li><strong>Arrivée / Départ :</strong> Arrivée à partir de 16h, départ avant 10h.</li>
  <li><strong>Règlement intérieur :</strong> Non-fumeur, pas de fêtes, animaux sur accord préalable.</li>
  <li><strong>Solde :</strong> À régler au plus tard le jour de l’arrivée (ou en ligne avant l’arrivée).</li>
</ul>
</div>
    </main>
  );
}
