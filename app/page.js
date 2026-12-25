export default function Home() {
  const numero = "237657561288"
  const produits = [
    { nom: "Carton Huile Végétale 20L", prix: "25,000 FCFA", stock: "En stock", img: "🛢️" },
    { nom: "Sac Riz Parfumé 50kg", prix: "30,000 FCFA", stock: "En stock", img: "🌾" },
    { nom: "Carton Savon SNH 250g x20", prix: "15,000 FCFA", stock: "Bientôt", img: "🧼" },
    { nom: "Carton Spaghetti 500g x20", prix: "18,000 FCFA", stock: "En stock", img: "🍝" },
  ]

  return (
    <div style={{fontFamily: 'Arial', background: '#f3f4f6', margin: 0}}>
      
      {/* NAVBAR */}
      <nav style={{background: 'white', padding: '16px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', position: 'sticky', top: 0}}>
        <div style={{maxWidth: '1000px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <h1 style={{fontSize: '24px', fontWeight: 'bold', color: '#166534'}}>Grossiste237<span style={{color: '#16a34a'}}>.B2B</span></h1>
          <a href={`https://wa.me/${numero}`} style={{background: '#16a34a', color: 'white', padding: '10px 20px', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold'}}>
            WhatsApp
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section style={{background: 'linear-gradient(to right, #15803d, #16a34a)', color: 'white', padding: '60px 20px', textAlign: 'center'}}>
        <h2 style={{fontSize: '36px', fontWeight: 'bold'}}>Prix Grossiste Direct Usine</h2>
        <p style={{fontSize: '18px', marginTop: '10px'}}>Livraison rapide à Douala & Yaoundé. Minimum 1 carton.</p>
      </section>

      {/* PRODUITS */}
      <section style={{maxWidth: '1000px', margin: '0 auto', padding: '40px 20px'}}>
        <h3 style={{fontSize: '24px', fontWeight: 'bold', marginBottom: '20px', color: '#1f2937'}}>Nos Produits B2B</h3>
        <div style={{display: 'grid', gap: '20px'}}>
          {produits.map((p, i) => (
            <div key={i} style={{background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)'}}>
              <div style={{fontSize: '40px'}}>{p.img}</div>
              <h4 style={{fontSize: '20px', fontWeight: 'bold', margin: '10px 0'}}>{p.nom}</h4>
              <p style={{fontSize: '24px', fontWeight: 'bold', color: '#15803d'}}>{p.prix}</p>
              <p style={{color: p.stock === 'En stock' ? '#16a34a' : '#ea580c', fontWeight: 'bold'}}>● {p.stock}</p>
              <a href={`https://wa.me/${numero}?text=Bonjour Grossiste237, je veux commander: ${p.nom}`} 
                 style={{marginTop: '15px', display: 'block', textAlign: 'center', background: '#16a34a', color: 'white', padding: '12px', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold'}}>
                Commander sur WhatsApp
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{background: '#1f2937', color: 'white', padding: '30px', textAlign: 'center'}}>
        <p style={{fontSize: '18px', fontWeight: 'bold'}}>Grossiste237 B2B</p>
        <p style={{color: '#9ca3af'}}>Contact: +{numero}</p>
        <p style={{color: '#9ca3af'}}>Yaoundé, Cameroun | Paiement à la livraison</p>
      </footer>
    </div>
  )
}
