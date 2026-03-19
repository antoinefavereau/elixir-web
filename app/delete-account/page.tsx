export default function DeleteAccount() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">Suppression de compte</h1>
      <p className="max-w-md text-center">
        Pour supprimer votre compte et vos données, veuillez nous envoyer un
        email à{" "}
        <a href="mailto:support@elixir-app.com" className="underline">
          support@elixir-app.com
        </a>{" "}
        en utilisant l'adresse email exacte liée à votre compte Elixir.
      </p>
    </main>
  );
}
