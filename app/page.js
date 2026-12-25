export default function Home() {
  const numero = "+237657561288"
  const produits = [
    { nom: "Carton Huile Végétale 20L", prix: "25,000 FCFA", stock: "En stock", img: "🛢️" },
    { nom: "Sac Riz Parfumé 50kg", prix: "30,000 FCFA", stock: "En stock", img: "🌾" },
    { nom: "Carton Savon SNH 250g x20", prix: "15,000 FCFA", stock: "Bientôt", img: "🧼" },
    { nom: "Carton Spaghetti 500g x20", prix: "18,000 FCFA", stock: "En stock", img: "🍝" },
  ]

  return (
    <main className="min-h-screen bg-gray-100 font-sans">
      
      {/* NAVBAR PRO */}
      <nav className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-800">Grossiste237<span className="text-green-600">.B2B</span></h1>
          <a href={`https://wa.me/${numero.replace('+', '')}`} target="_blank" className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg font-semibold">
            WhatsApp
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-green-700 to-green-500 text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold">Prix Grossiste Direct Usine</h2>
          <p className="mt-4 text-lg">Livraison rapide à Douala & Yaoundé. Minimum 1 carton.</p>
        </div>
      </section>

      {/* PRODUITS */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h3 className="text-2xl font-bold mb-6 text-gray-800">Nos Produits B2B</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {produits.map((p, i) => (
            <div key={i} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition">
              <div className="text-5xl mb-4">{p.img}</div>
              <h4 className="text-xl font-bold text-gray-900">{p.nom}</h4>
              <p className="text-green-700 font-bold text-2xl my-2">{p.prix}</p>
              <span className={`text-sm font-semibold ${p.stock === 'En stock' ? 'text-green-600' : 'text-orange-500'}`}>
                ● {p.stock}
              </span>
              <a href={`https://wa.me/${numero.replace('+', '')}?text=Bonjour Grossiste237, je veux commander: ${p.nom}`} 
                 target="_blank"
                 className="mt-4 block w-full text-center bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-bold">
                Commander sur WhatsApp
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-800 text-white py-8 text-center">
        <p className="font-bold text-xl">Grossiste237 B2B</p>
        <p className="text-gray-400">Contact: {numero}</p>
        <p className="text-gray-400">Yaoundé, Cameroun | Paiement à la livraison</p>
        <p className="text-gray-400 mt-2">© 2026 Tous droits réservés</p>
      </footer>
    </main>
  )
}
