export default function Home() {
  const numero = "237657561288";
  
  const produits = [
    { nom: "Carton Huile Végétale 20L", prix: "25,000 FCFA", stock: "En stock", img: "🛢️", desc: "Bidon 20L - Qualité supérieure" },
    { nom: "Sac Riz Parfumé 50kg", prix: "30,000 FCFA", stock: "En stock", img: "🌾", desc: "Riz Thai 100% - Sac 50kg" },
    { nom: "Carton Savon SNH 250g x20", prix: "15,000 FCFA", stock: "Bientôt", img: "🧼", desc: "Savon de ménage - Carton de 20" },
    { nom: "Carton Spaghetti 500g x20", prix: "18,000 FCFA", stock: "En stock", img: "🍝", desc: "Pâtes alimentaires - 20 paquets" },
    { nom: "Carton Lait Concentré x24", prix: "22,000 FCFA", stock: "En stock", img: "🥛", desc: "Lait Bonnet Rouge - 24 boîtes" },
    { nom: "Carton Tomate Concentrée x24", prix: "20,000 FCFA", stock: "En stock", img: "🍅", desc: "Concentré de tomate 400g" },
  ];

  return (
    <div style={{fontFamily: 'system-ui, Arial', background: '#f9fafb', margin: 0, padding: 0}}>
      
      {/* HEADER */}
      <header style={{background: 'white', padding: '15px 20px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', position: 'sticky', top: 0}}>
        <div style={{maxWidth: '1100px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div>
            <h1 style={{fontSize: '22px', fontWeight: 'bold', color: '#166534', margin: 0}}>Grossiste237<span style={{color: '#16a34a'}}>.B2B</span></h1>
            <p style={{fontSize: '12px', color: '#6b7280', margin: 0}}>Prix Usine Direct</p>
          </div>
          <a href={`https://wa.me/${numero}`} style={{background: '#16a34a', color: 'white', padding: '10px 18px', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold', fontSize: '14px'}}>
            📱 WhatsApp
          </a>
        </div>
      </header>

      {/* BANNIERE */}
      <section style={{background: 'linear-gradient(135deg, #15803d 0%, #16a34a 100%)', color: 'white', padding: '50px 20px', textAlign: 'center'}}>
        <h2 style={{fontSize: '32px', fontWeight: 'bold', margin: '0 0 10px 0'}}>Grossiste N°1 au Cameroun</h2>
        <p style={{fontSize: '16px', margin: 0}}>Livraison 24h à Douala & Yaoundé • Minimum 1 Carton • Paiement à la livraison</p>
      </section>

      {/* CATALOGUE */}
      <section style={{maxWidth: '1100px', margin: '0 auto', padding: '40px 20px'}}>
        <h3 style={{fontSize: '26px', fontWeight: 'bold', marginBottom: '25px', color: '#111827'}}>Catalogue Produits</h3>
        
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px'}}>
          {produits.map((p, i) => {
            const message = encodeURIComponent(`Bonjour Grossiste237, je veux commander: ${p.nom} - ${p.prix}`);
            return (
              <div key={i} style={{background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
                  <div style={{fontSize: '45px'}}>{p.img}</div>
                  <div style={{flex: 1}}>
                    <h4 style={{fontSize: '18px', fontWeight: 'bold', margin: '0 0 5px 0', color: '#1f2937'}}>{p.nom}</h4>
                    <p style={{fontSize: '13px', color: '#6b7280', margin: '0 0 8px 0'}}>{p.desc}</p>
                    <p style={{fontSize: '22px', fontWeight: 'bold', color: '#15803d', margin: '0 0 8px 0'}}>{p.prix}</p>
                    <span style={{display: 'inline-block', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', background: p.stock === 'En stock' ? '#dcfce7' : '#ffedd5', color: p.stock === 'En stock' ? '#166534' : '#9a3412'}}>
                      ● {p.stock}
                    </span>
                  </div>
                </div>
                <a href={`https://wa.me/${numero}?text=${message}`} 
                   style={{marginTop: '15px', display: 'block', textAlign: 'center', background: '#16a34a', color: 'white', padding: '12px', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold'}}>
                  Commander maintenant
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* PIED DE PAGE */}
      <footer style={{background: '#111827', color: 'white', padding: '30px 20px', marginTop: '40px'}}>
        <div style={{maxWidth: '1100px', margin: '0 auto', textAlign: 'center'}}>
          <p style={{fontSize: '18px', fontWeight: 'bold', margin: '0 0 10px 0'}}>Grossiste237 B2B</p>
          <p style={{color: '#9ca3af', margin: '5px 0'}}>📞 Contact: +{numero}</p>
          <p style={{color: '#9ca3af', margin: '5px 0'}}>📍 Yaoundé, Cameroun</p>
          <p style={{color: '#6b7280', fontSize: '12px', marginTop: '15px'}}>© 2026 Grossiste237. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}
