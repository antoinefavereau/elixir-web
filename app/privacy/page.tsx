export default function Privacy() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center gap-8 px-6 py-10">
      <div className="flex flex-col gap-4">
        <h1 className="text-4xl font-bold">Politique de confidentialité</h1>
        <p className="text-sm">Dernière mise à jour : 19 mars 2026</p>
        <p className="max-w-2xl">
          Bienvenue sur Elixir ! La protection de vos données personnelles est
          une priorité pour nous. Cette politique explique comment nous
          collectons, utilisons et protégeons vos informations.
        </p>
      </div>
      <div className="max-w-2xl prose prose-invert">
        <ol>
          <li>
            <h3>Les données que nous collectons</h3>
            <ul>
              <li>
                <strong>Données de compte :</strong> Votre adresse e-mail. Si
                vous utilisez la connexion via un tiers (comme Google), nous
                récupérons également votre nom public et votre photo de profil.
              </li>
              <li>
                <strong>Contenu généré :</strong> Les recettes de boissons que
                vous créez, votre inventaire d'ingrédients et vos favoris.
              </li>
              <li>
                <strong>Données techniques :</strong> Informations basiques
                liées au fonctionnement de l'application (logs d'erreurs, type
                d'appareil) nécessaires pour corriger les bugs.
              </li>
            </ul>
          </li>

          <li>
            <h3>Comment nous utilisons vos données</h3>
            <ul>
              <li>
                Vous permettre de créer, gérer et sauvegarder votre bar virtuel.
              </li>
              <li>
                Générer un menu public accessible par QR Code pour vos invités.
              </li>
              <li>
                Personnaliser votre profil public (nom et avatar) sur les
                recettes publiques.
              </li>
            </ul>
          </li>

          <li>
            <h3>Partage de vos données</h3>
            <p>
              <strong>
                Nous ne vendons ni ne louons vos données personnelles.
              </strong>{" "}
              Vos données sont uniquement hébergées chez nos prestataires
              techniques essentiels (Supabase pour la base de données, Vercel
              pour l'hébergement web) qui respectent les normes de sécurité les
              plus strictes.
            </p>
          </li>

          <li>
            <h3>Visibilité de vos données</h3>
            <p>
              Si vous partagez le QR Code de votre menu, vos invités auront un
              accès en lecture seule à votre inventaire et vos recettes
              sélectionnées. Si vous créez une recette publique, votre nom et
              avatar y seront associés publiquement.
            </p>
          </li>
        </ol>
      </div>
    </main>
  );
}
