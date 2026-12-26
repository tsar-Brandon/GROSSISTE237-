"use client";
import React, { useState } from "react";

export default function Home() {
  const numero = "237657561288";

  const produits = [
    {
      id: 1,
      nom: "Carton Huile Végétale 20L",
      ref: "G237-HUI-20L",
      categorie: "Huiles & Graisses",
      moq: 1,
      paliers: [
        { min: 1, max: 9, prix: 25000 },
        { min: 10, max: 49, prix: 24000 },
        { min: 50, max: 9999, prix: 23000 },
      ],
      prixConseilleDetail: 28000,
      stock: "En stock (450+)",
      origine: "Cameroun / Import",
      img: "🛢️",
      desc: "Bidon 20L - Huile végétale raffinée triple filtrage, idéale boutiques & restaurants.",
    },
    {
      id: 2,
      nom: "Sac Riz Parfumé 50kg",
      ref: "G237-RIZ-50K",
      categorie: "Céréales & Grains",
      moq: 1,
      paliers: [
        { min: 1, max: 9, prix: 30000 },
        { min: 10, max: 49, prix: 29000 },
        { min: 50, max: 9999, prix: 28000 },
      ],
      prixConseilleDetail: 33500,
      stock: "En stock (800+)",
      origine: "Thaïlande 100%",
      img: "🌾",
      desc: "Riz long grain parfumé brisure fine - Sac tissé haute résistance 50kg.",
    },
    {
      id: 3,
      nom: "Carton Savon SNH 250g x20",
      ref: "G237-SAV-250",
      categorie: "Hygiène & Ménage",
      moq: 2,
      paliers: [
        { min: 2, max: 9, prix: 15000 },
        { min: 10, max: 49, prix: 14500 },
        { min: 50, max: 9999, prix: 13800 },
      ],
      prixConseilleDetail: 17500,
      stock: "Arrivage 48h",
      origine: "Cameroun",
      img: "🧼",
      desc: "Savon de ménage multi-usage - Carton renforcé de 20 morceaux de 250g.",
    },
    {
      id: 4,
      nom: "Carton Spaghetti 500g x20",
      ref: "G237-SPA-500",
      categorie: "Épicerie Sèche",
      moq: 1,
      paliers: [
        { min: 1, max: 9, prix: 18000 },
        { min: 10, max: 49, prix: 17200 },
        { min: 50, max: 9999, prix: 16500 },
      ],
      prixConseilleDetail: 20500,
      stock: "En stock (320+)",
      origine: "Import Premium",
      img: "🍝",
      desc: "Pâtes alimentaires blé dur - Carton de 20 paquets de 500g.",
    },
    {
      id: 5,
      nom: "Carton Lait Concentré x24",
      ref: "G237-LAI-24B",
      categorie: "Produits Laitiers",
      moq: 1,
      paliers: [
        { min: 1, max: 9, prix: 22000 },
        { min: 10, max: 49, prix: 21200 },
        { min: 50, max: 9999, prix: 20500 },
      ],
      prixConseilleDetail: 25000,
      stock: "En stock (500+)",
      origine: "Import Certifié",
      img: "🥛",
      desc: "Lait concentré sucré/non sucré - Carton de 24 boîtes.",
    },
    {
      id: 6,
      nom: "Carton Tomate Concentrée x24",
      ref: "G237-TOM-400",
      categorie: "Épicerie Sèche",
      moq: 1,
      paliers: [
        { min: 1, max: 9, prix: 20000 },
        { min: 10, max: 49, prix: 19200 },
        { min: 50, max: 9999, prix: 18500 },
      ],
      prixConseilleDetail: 23000,
      stock: "En stock (600+)",
      origine: "Import Certifié",
      img: "🍅",
      desc: "Double concentré de tomate 400g boîte métal - Carton de 24 unités.",
    },
  ];

  const categories = [
    "Toutes les catégories",
    "Huiles & Graisses",
    "Céréales & Grains",
    "Épicerie Sèche",
    "Produits Laitiers",
    "Hygiène & Ménage",
  ];

  const [recherche, setRecherche] = useState("");
  const [categorieActive, setCategorieActive] = useState("Toutes les catégories");
  const [panier, setPanier] = useState([]);
  const [panierOuvert, setPanierOuvert] = useState(false);

  const [rfqProduit, setRfqProduit] = useState("");
  const [rfqQuantite, setRfqQuantite] = useState("50 cartons");
  const [rfqVille, setRfqVille] = useState("Douala");
  const [rfqActivite, setRfqActivite] = useState("Boutique / Alimentation");

  const obtenirPrixUnitaire = (produit, qte) => {
    const palier = produit.paliers.find((p) => qte >= p.min && qte <= p.max);
    return palier ? palier.prix : produit.paliers[0].prix;
  };

  const produitsFiltres = produits.filter((p) => {
    const matchCat =
      categorieActive === "Toutes les catégories" ||
      p.categorie === categorieActive;
    const matchSearch =
      p.nom.toLowerCase().includes(recherche.toLowerCase()) ||
      p.ref.toLowerCase().includes(recherche.toLowerCase()) ||
      p.desc.toLowerCase().includes(recherche.toLowerCase());
    return matchCat && matchSearch;
  });

  const ajouterAuPanier = (produit, qteAjout = 1) => {
    const qteInitiale = Math.max(qteAjout, produit.moq);
    setPanier((prev) => {
      const existe = prev.find((item) => item.id === produit.id);
      if (existe) {
        return prev.map((item) =>
          item.id === produit.id ? { ...item, qte: item.qte + qteAjout } : item
        );
      }
      return [...prev, { ...produit, qte: qteInitiale }];
    });
    setPanierOuvert(true);
  };

  const modifierQte = (id, delta) => {
    setPanier((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qte: item.qte + delta } : item
        )
        .filter((item) => item.qte > 0)
    );
  };

  const totalArticles = panier.reduce((acc, item) => acc + item.qte, 0);

  const totalFinal = panier.reduce((acc, item) => {
    const prixPalier = obtenirPrixUnitaire(item, item.qte);
    return acc + prixPalier * item.qte;
  }, 0);

  const economiesPaliers = panier.reduce((acc, item) => {
    const prixBase = item.paliers[0].prix;
    const prixPalier = obtenirPrixUnitaire(item, item.qte);
    return acc + (prixBase - prixPalier) * item.qte;
  }, 0);

  const formatPrix = (montant) => montant.toLocaleString("fr-FR") + " FCFA";

  const genererLienWhatsAppPanier = () => {
    let message = "🇨🇲 *BON DE COMMANDE B2B - GROSSISTE237*\n";
    message += "────────────────────\n";
    panier.forEach((item) => {
      const pu = obtenirPrixUnitaire(item, item.qte);
      message += `▪ *${item.qte}x* ${item.nom} [${item.ref}]\n   ↳ PU palier : ${formatPrix(pu)} | Sous-total : *${formatPrix(pu * item.qte)}*\n`;
    });
    message += "────────────────────\n";
    message += `📦 *Volume total :* ${totalArticles} unité(s)\n`;
    if (economiesPaliers > 0) {
      message += `📉 *Économie tarif gros :* -${formatPrix(economiesPaliers)}\n`;
    }
    message += `💰 *TOTAL NET À PAYER : ${formatPrix(totalFinal)}*\n\n`;
    message += `📍 *Ville & Quartier de livraison :* \n`;
    message += `💳 *Mode de paiement :* Espèces / OM / MoMo à la livraison`;
    return `https://wa.me/${numero}?text=${encodeURIComponent(message)}`;
  };

  const envoyerRFQ = (e) => {
    e.preventDefault();
    const texte = `📋 *DEMANDE DE COTATION (RFQ) - GROSSISTE237*\n\n• *Produit(s) recherché(s) :* ${rfqProduit || "Catalogue général"}\n• *Quantité estimée :* ${rfqQuantite}\n• *Ville de livraison :* ${rfqVille}\n• *Profil acheteur :* ${rfqActivite}\n\nMerci de me transmettre votre meilleure offre usine.`;
    window.open(
      `https://wa.me/${numero}?text=${encodeURIComponent(texte)}`,
      "_blank"
    );
  };

  return (
    <div
      style={{
        fontFamily:
          'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        background: "#f4f6f9",
        color: "#111827",
        margin: 0,
        padding: 0,
      }}
    >
      {/* TOP BAR */}
      <div
        style={{
          background: "#0f172a",
          color: "#e2e8f0",
          fontSize: "12px",
          padding: "8px 20px",
        }}
      >
        <div
          style={{
            maxWidth: "1240px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <span style={{ color: "#4ade80", fontWeight: "700" }}>
              ✓ Fournisseur Vérifié Cameroun
            </span>
            <span>|</span>
            <span>🛡️ Paiement 100% sécurisé à la livraison</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <span>🚚 Expédition Douala • Yaoundé • Régions</span>
            <a
              href="#rfq"
              style={{
                color: "#fb923c",
                fontWeight: "700",
                textDecoration: "none",
              }}
            >
              Demander un devis (RFQ) →
            </a>
          </div>
        </div>
      </div>

      {/* HEADER */}
      <header
        style={{
          background: "white",
          padding: "16px 20px",
          borderBottom: "1px solid #e2e8f0",
          position: "sticky",
          top: 0,
          zIndex: 40,
          boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
        }}
      >
        <div
          style={{
            maxWidth: "1240px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                background: "linear-gradient(135deg, #16a34a, #15803d)",
                color: "white",
                width: "40px",
                height: "40px",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "900",
                fontSize: "20px",
              }}
            >
              G
            </div>
            <div>
              <h1
                style={{
                  fontSize: "22px",
                  fontWeight: "900",
                  color: "#0f172a",
                  margin: 0,
                  letterSpacing: "-0.5px",
                }}
              >
