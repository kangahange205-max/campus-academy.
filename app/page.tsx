export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* En-tête */}
      <header className="flex items-center justify-between px-6 py-5 border-b border-slate-800 max-w-6xl mx-auto">
        <div className="text-xl font-bold tracking-tight text-blue-400">
          Campus Academy
        </div>
        <a
          href="#cours"
          className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-medium transition"
        >
          Explorer les cours
        </a>
      </header>

      {/* Section principale */}
      <section className="px-6 py-20 text-center max-w-3xl mx-auto">
        <span className="inline-block px-3 py-1 mb-6 text-xs font-semibold uppercase tracking-wider text-blue-300 bg-blue-950/60 border border-blue-800 rounded-full">
          Plateforme en ligne
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-6">
          Apprends plus vite avec <span className="text-blue-400">Campus Academy</span>
        </h1>
        <p className="text-slate-400 text-lg mb-8">
          Accède à tes cours, exercices corrigés et ressources pédagogiques depuis ton téléphone ou ton ordinateur.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#cours"
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold transition"
          >
            Commencer maintenant
          </a>
        </div>
      </section>

      {/* Cartes de présentation */}
      <section id="cours" className="px-6 pb-20 max-w-6xl mx-auto grid gap-6 sm:grid-cols-3">
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <h2 className="text-lg font-semibold mb-2">Cours structurés</h2>
          <p className="text-slate-400 text-sm">
            Des leçons claires et organisées pour progresser étape par étape.
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <h2 className="text-lg font-semibold mb-2">Exercices & TD</h2>
          <p className="text-slate-400 text-sm">
            Entraîne-toi avec des exercices pratiques et leurs corrections détaillées.
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
          <h2 className="text-lg font-semibold mb-2">Suivi connecté</h2>
          <p className="text-slate-400 text-sm">
            Base de données Supabase prête à accueillir tes utilisateurs et tes contenus.
          </p>
        </div>
      </section>
    </main>
  )
}

