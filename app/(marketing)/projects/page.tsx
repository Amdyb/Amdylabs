'use client'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { useLang } from '@/lib/lang'

const T = {
  fr: {
    tag: 'Nos Produits', title1: 'CE QUE NOUS', title2: 'AVONS CONSTRUIT',
    sub: 'De vraies solutions pour de vraies problèmes — des systèmes de caisse aux applications mobiles, partout dans le monde.',
    live: 'En ligne', dev: 'En développement', soon: 'Bientôt disponible',
    similarBtn: 'Construire quelque chose de similaire',
    visitBtn: 'Visiter',
    moreTag: 'Et bien plus', moreTitle1: 'TOUJOURS EN', moreTitle2: 'CONSTRUCTION',
    moreSub: 'AMDY LABS construit continuellement de nouvelles solutions pour des entrepreneurs et entreprises partout dans le monde.',
    others: [
      { name: 'Tableaux de Bord', desc: 'Analytiques personnalisés pour toute entreprise, partout dans le monde.', tag: 'Sur mesure' },
      { name: 'Boutiques E-Commerce', desc: 'Boutiques en ligne avec paiements locaux et commandes WhatsApp.', tag: 'E-Commerce' },
      { name: 'Outils IA', desc: 'Automatisation intelligente pour évoluer sans augmenter les effectifs.', tag: 'IA' },
      { name: 'Logiciels Entreprise', desc: 'ERP, CRM et outils de gestion interne sur mesure.', tag: 'Entreprise' },
    ],
    ctaTitle: 'Votre projet est le suivant', ctaSub: 'Partagez votre idée et nous la transformerons en produit de classe mondiale.', ctaBtn: 'Démarrer un projet',
  },
  en: {
    tag: 'Our Products', title1: 'WHAT WE HAVE', title2: 'BUILT',
    sub: 'Real solutions for real problems — from POS systems to mobile apps, built for entrepreneurs worldwide.',
    live: 'Live', dev: 'In Development', soon: 'Coming soon · iPhone & Android',
    similarBtn: 'Build something similar',
    visitBtn: 'Visit',
    moreTag: 'And more', moreTitle1: 'ALWAYS', moreTitle2: 'BUILDING',
    moreSub: 'AMDY LABS continuously builds new solutions for entrepreneurs and businesses worldwide.',
    others: [
      { name: 'Dashboards', desc: 'Custom analytics for businesses across all sectors, anywhere in the world.', tag: 'Custom' },
      { name: 'E-Commerce Stores', desc: 'Online stores with local payment gateways and WhatsApp ordering.', tag: 'E-Commerce' },
      { name: 'AI Tools', desc: 'Smart automation to scale without increasing headcount.', tag: 'AI' },
      { name: 'Enterprise Software', desc: 'Custom ERP, CRM and internal management tools.', tag: 'Enterprise' },
    ],
    ctaTitle: 'Your project is next', ctaSub: 'Share your idea and we\'ll turn it into a world-class digital product.', ctaBtn: 'Start a Project',
  }
}

const PROJECTS = [
  {
    name: 'CaissePro', status: 'live',
    subFr: 'Caisse & Gestion d\'entreprise SaaS', subEn: 'POS & Business Management SaaS',
    descFr: 'Système de caisse moderne et multi-tenant conçu pour les commerçants africains. PWA hors connexion avec reçus WhatsApp, suivi des crédits clients, gestion des stocks, rapports quotidiens et intégration native Wave/Orange Money.',
    descEn: 'Modern multi-tenant POS system designed for African merchants. Offline PWA with WhatsApp receipts, customer credit tracking, inventory management, daily reports and native Wave/Orange Money integration.',
    logo: '/logo-caissepro.png', logoBg: '#0d1f4a',
    accentColor: '#1a6ef5',
    tags: ['Next.js 16', 'Supabase', 'PWA', 'Wave API', 'Orange Money'],
    features: { fr: ['Gestion des stocks', 'Reçus WhatsApp', 'Crédit clients', 'Rapports', 'Boutique en ligne', 'Multi-employés'], en: ['Inventory management', 'WhatsApp receipts', 'Customer credit', 'Reports', 'Online store', 'Multi-staff'] },
    link: 'https://caissepro.app',
  },
  {
    name: 'ImmoPro', status: 'live',
    subFr: 'Plateforme Immobilière — Sénégal', subEn: 'Real Estate Platform — Senegal',
    descFr: 'Plateforme immobilière moderne pour le marché sénégalais. Annonces, visites virtuelles, agents certifiés et transactions sécurisées. Premier entrant sur un secteur de 2 milliards de dollars.',
    descEn: 'Modern real estate platform for the Senegalese market. Listings, virtual tours, certified agents and secure transactions. First-mover in a $2B+ sector.',
    logo: '/logo-immopro.png', logoBg: '#0a1a6e',
    accentColor: '#f59e0b',
    tags: ['Next.js', 'Supabase', 'Maps', 'Sénégal'],
    features: { fr: ['Annonces immobilières', 'Visites virtuelles', 'Agents certifiés', 'Transactions sécurisées', 'Recherche avancée', 'Multi-villes'], en: ['Property listings', 'Virtual tours', 'Certified agents', 'Secure transactions', 'Advanced search', 'Multi-city'] },
    link: 'https://immopro.agency',
  },
  {
    name: 'VYBZ Social', status: 'live',
    subFr: 'Plateforme Sociale & Vie Nocturne', subEn: 'Social & Nightlife Platform',
    descFr: '"C\'est quoi les VYBZ ce soir ?" — Une plateforme sociale vibrante connectant les gens aux événements, à la vie nocturne et aux expériences à Dakar et dans toute la diaspora africaine.',
    descEn: '"What are the VYBZ tonight?" — A vibrant social platform connecting people to events, nightlife and experiences in Dakar and the African diaspora.',
    logo: '/logo-vybz.png', logoBg: '#150020',
    accentColor: '#8b5cf6',
    tags: ['React Native', 'Firebase', 'Maps', 'Events'],
    features: { fr: ['Découverte d\'événements', 'Vie nocturne', 'Réseau social', 'Achat billets', 'Groupes', 'Profils créateurs'], en: ['Event discovery', 'Nightlife', 'Social network', 'Ticket buying', 'Groups', 'Creator profiles'] },
    link: 'https://vybz.city',
  },
  {
    name: 'RigCoach', status: 'live',
    subFr: 'Application Mobile · iPhone & Android', subEn: 'Mobile App · iPhone & Android',
    taglineFr: 'L\'application indispensable pour les camionneurs',
    taglineEn: 'The must-have app for truck drivers',
    descFr: 'L\'application financière pour owner-operators et camionneurs : revenu net réel par chargement, vérification des sous-paiements, carburant et IFTA, numérisation des documents, alertes météo sur votre route. Conçu par un vrai camionneur.',
    descEn: 'The money app for owner-operators and truck drivers: real take-home on every load, short-pay checks, fuel and IFTA, paperwork scanning, weather alerts on your route. Built by a trucker.',
    logo: '/logo-rigcoach.png', logoBg: '#0a1628',
    screenshot: '/portfolio/rigcoach/store/play-screenshots/01-know-your-real-take-home.png',
    accentColor: '#00c853',
    tags: ['React Native', 'Expo', 'iOS', 'Android', 'USA'],
    features: { fr: ['Revenu net par chargement', 'Vérification sous-paiements', 'Suivi carburant & IFTA', 'Scan de documents', 'Alertes météo sur route', 'Plans Free & Pro'], en: ['Real take-home per load', 'Short-pay checker', 'Fuel & IFTA tracking', 'Paperwork scanning', 'Weather alerts on route', 'Free & Pro plans'] },
    link: 'https://www.rigcoach.com',
  },
  {
    name: 'ClickTaxi', status: 'soon',
    subFr: 'Transport & VTC — Dakar, Sénégal', subEn: 'Ride-Hailing — Dakar, Senegal',
    taglineFr: 'Le taxi africain réinventé',
    taglineEn: 'African ride-hailing reimagined',
    descFr: 'Plateforme de VTC à commission zéro pour les marchés africains. Les conducteurs gardent 100% de leurs revenus. Mise en relation directe entre passagers et chauffeurs, paiements mobiles intégrés et tarifs transparents.',
    descEn: 'Zero-commission ride-hailing platform for African markets. Drivers keep 100% of their earnings. Direct passenger-to-driver matching, integrated mobile payments and transparent fares.',
    logo: '/logo-clicktaxi.png', cover: '/project-clicktaxi.webp', logoBg: '#0a2a6e',
    accentColor: '#f59e0b',
    tags: ['React Native', 'Maps API', 'Mobile Money', 'Sénégal'],
    features: { fr: ['Commission 0%', 'Paiement mobile', 'Suivi GPS temps réel', 'Tarifs transparents', 'iOS & Android', 'Mise en relation directe'], en: ['0% commission', 'Mobile payments', 'Real-time GPS tracking', 'Transparent fares', 'iOS & Android', 'Direct matching'] },
    link: 'https://clicktaxi.sn',
  },
  {
    name: 'D3EX Express', status: 'live',
    subFr: 'Cargo & Logistique — Detroit · Dakar · Mondial', subEn: 'Cargo & Logistics — Detroit · Dakar · Worldwide',
    taglineFr: 'Detroit. Dakar. Partout.',
    taglineEn: 'Detroit. Dakar. Worldwide.',
    descFr: 'Cargo et logistique reliant Detroit (USA) et Dakar (Sénégal) : « Cargo personnel. Soin professionnel. » Envoi de colis personnels, fret aérien sur devis, achat en ligne avec réception et réexpédition. Expédition de véhicules et de conteneurs bientôt disponible.',
    descEn: 'Cargo and logistics connecting Detroit, USA and Dakar, Senegal: "Personal cargo. Professional care." Personal package shipping, air cargo by quote, and buy-online receiving and forwarding. Vehicle and container shipping coming soon.',
    logo: '/logo-d3ex.png', logoBg: '#f8f9fa',
    accentColor: '#c8102e',
    tags: ['Cargo', 'Logistics', 'USA', 'Afrique', 'Detroit'],
    features: { fr: ['Colis personnels', 'Fret aérien sur devis', 'Achat en ligne & réexpédition', 'Véhicules (bientôt)', 'Conteneurs (bientôt)', 'Detroit ↔ Dakar'], en: ['Personal packages', 'Air cargo by quote', 'Buy-online forwarding', 'Vehicles (coming soon)', 'Containers (coming soon)', 'Detroit ↔ Dakar'] },
    link: 'https://d3ex.net',
  },
  {
    name: 'RigCoach Fleet', status: 'soon',
    subFr: 'Gestion de Flotte — USA', subEn: 'Fleet Management — USA',
    taglineFr: 'La flotte sous contrôle, le chauffeur aux commandes',
    taglineEn: 'Fleet under control, driver in the seat',
    descFr: 'Module flotte pour transporteurs et owner-operators. Tableau de bord transporteur en temps réel, assignation de chargements, suivi GPS, documents de conformité et rapports de paie — tout relié à l\'app RigCoach du chauffeur.',
    descEn: 'Fleet module for carriers and owner-operators. Real-time carrier dashboard, load assignment, GPS tracking, compliance documents and pay statements — all connected to the driver\'s RigCoach app.',
    logo: '/logo-rigcoach.png', cover: '/project-rigcoachfleet.webp', logoBg: '#050c1f',
    accentColor: '#00c853',
    tags: ['React Native', 'Expo', 'Supabase', 'USA', 'Trucking'],
    features: { fr: ['Tableau de bord transporteur', 'Assignation de chargements', 'Suivi GPS temps réel', 'Documents de conformité DOT', 'Rapports de paie', 'Relié à l\'app chauffeur'], en: ['Carrier dashboard', 'Load assignment', 'Real-time GPS tracking', 'DOT compliance docs', 'Pay statements', 'Linked to driver app'] },
    link: null,
  },
  {
    name: 'Azaad Gainde Path', status: 'live',
    subFr: 'Site Web — Transport & Fret, Michigan', subEn: 'Website — Trucking & Freight, Michigan',
    descFr: 'Site web professionnel pour une entreprise de transport routier et de fret basée à Warren, Michigan. Demandes de devis en ligne pour les expéditeurs, et section recrutement pour les chauffeurs CDL.',
    descEn: 'Professional website for a trucking and freight company based in Warren, Michigan. Online quote requests for shippers, plus a recruitment section for CDL drivers.',
    logo: null, cover: '/project-azaadgaindepath.webp', logoBg: '#0a1128',
    accentColor: '#f97316',
    tags: ['Website', 'Freight', 'Trucking', 'Michigan'],
    features: { fr: ['Demande de devis en ligne', 'Recrutement chauffeurs', 'Page services', 'Page carrières', 'Formulaire de contact', 'Basé à Warren, MI'], en: ['Online quote request', 'Driver recruitment', 'Services page', 'Careers page', 'Contact form', 'Based in Warren, MI'] },
    link: 'https://www.azaadgaindepath.com',
  },
  {
    name: 'Baba Hamdy', status: 'soon',
    statusLabel: { fr: 'Bientôt disponible', en: 'Coming soon' },
    subFr: 'Site Web — Artiste musical, Dakar', subEn: 'Website — Music Artist, Dakar',
    descFr: 'Site officiel de Baba Hamdy, artiste musical de Dakar : « Ma musique, mes productions, mon histoire. » Page « bientôt disponible » avec compte à rebours, bilingue FR/EN, conçue et développée par AmdyLabs.',
    descEn: 'Official website for Baba Hamdy, a music artist from Dakar: "My music, my productions, my story." Coming-soon page with countdown, bilingual FR/EN, designed and built by AmdyLabs.',
    logo: null, cover: '/project-babahamdy.webp', logoBg: '#041513',
    accentColor: '#14b8a6',
    tags: ['Website', 'Music', 'Dakar', 'Bilingual'],
    features: { fr: ['Page bientôt disponible', 'Compte à rebours', 'Bilingue FR / EN', 'Aperçu privé', 'Design sur mesure', 'Domaine personnalisé'], en: ['Coming-soon page', 'Countdown timer', 'Bilingual FR / EN', 'Private preview', 'Custom design', 'Custom domain'] },
    link: 'https://babahamdy.com',
  },
  {
    name: 'Mon Livreur', status: 'dev',
    subFr: 'Livraison & Logistique', subEn: 'Delivery & Logistics',
    descFr: '"Livrer plus vite, plus loin, pour vous." Plateforme complète de livraison et logistique en temps réel pour les entreprises africaines. Dispatch intelligent, suivi GPS et notifications WhatsApp.',
    descEn: '"Deliver faster, further, for you." Full real-time delivery and logistics platform for African businesses. Smart dispatch, GPS tracking and WhatsApp notifications.',
    logo: '/logo-monlivreur.png', logoBg: '#0d2a1a',
    accentColor: '#059669',
    tags: ['React Native', 'Node.js', 'Maps API', 'WhatsApp'],
    features: { fr: ['Suivi en temps réel', 'Dispatch livreurs', 'Alertes WhatsApp', 'Optimisation routes', 'Gestion commandes', 'Analytiques'], en: ['Real-time tracking', 'Driver dispatch', 'WhatsApp alerts', 'Route optimization', 'Order management', 'Analytics'] },
    link: null,
  },
]

export default function ProjectsPage() {
  const { lang } = useLang()
  const t = T[lang === 'ar' ? 'en' : lang]

  // Helper — logo panel (shared left/right)
  const LogoPanel = ({ p }: { p: typeof PROJECTS[0] }) => (
    <div style={{ background: p.logoBg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 'cover' in p && p.cover ? '0 0 28px' : 30, gap: 16, minHeight: 280, position: 'relative', overflow: 'hidden' }}>
      {/* blurred copy of the cover image fills the panel behind the full image */}
      {'cover' in p && p.cover && (
        <div style={{ position: 'absolute', inset: 0, opacity: 0.55 }}>
          <Image src={p.cover} alt="" fill sizes="320px" style={{ objectFit: 'cover', filter: 'blur(22px)', transform: 'scale(1.25)' }} />
        </div>
      )}
      {/* screenshot strip for RigCoach */}
      {'screenshot' in p && p.screenshot && (
        <div style={{ position: 'absolute', inset: 0, opacity: 0.13 }}>
          <Image src={p.screenshot} alt="" fill style={{ objectFit: 'cover', objectPosition: 'top' }} />
        </div>
      )}
      {'cover' in p && p.cover ? (
        <div style={{ position: 'relative', width: '100%', aspectRatio: '4 / 3' }}>
          <Image src={p.cover} alt={p.name} fill sizes="320px" style={{ objectFit: 'cover' }} />
        </div>
      ) : (
      <div style={{ position: 'relative', width: 260, maxWidth: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {p.logo ? (
          <Image src={p.logo} alt={p.name} width={520} height={520} sizes="260px" style={{ objectFit: 'contain', width: '100%', height: 'auto', borderRadius: 18 }} />
        ) : (
          <span style={{ fontFamily: 'Syne, system-ui', fontWeight: 800, fontSize: 26, letterSpacing: '-0.02em', textAlign: 'center', lineHeight: 1.1, color: p.accentColor, textTransform: 'uppercase' }}>{p.name}</span>
        )}
      </div>
      )}
      <span style={{
        background: p.status === 'live' ? 'rgba(0,200,83,0.15)' : p.status === 'soon' ? 'rgba(0,200,83,0.12)' : 'rgba(255,255,255,0.1)',
        color: p.status === 'live' ? '#00e676' : p.status === 'soon' ? '#00c853' : 'rgba(255,255,255,0.6)',
        border: `1px solid ${p.status === 'live' ? 'rgba(0,230,118,0.3)' : p.status === 'soon' ? 'rgba(0,200,83,0.3)' : 'rgba(255,255,255,0.2)'}`,
        borderRadius: 20, padding: '5px 14px', fontSize: 11, fontWeight: 700, position: 'relative', textAlign: 'center'
      }}>
        {p.status === 'live' ? t.live : p.status === 'soon' ? ('statusLabel' in p && p.statusLabel ? p.statusLabel[lang === 'fr' ? 'fr' : 'en'] : t.soon) : t.dev}
      </span>
      {p.link && (
        <a href={p.link} target="_blank" rel="noreferrer" style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4, position: 'relative' }}>
          {p.link.replace('https://www.', '').replace('https://', '')} <ExternalLink size={10} />
        </a>
      )}
    </div>
  )

  return (
    <div style={{ paddingTop: 72, background: '#060818', color: '#f8fafc' }}>

      {/* HERO */}
      <section style={{ position: 'relative', padding: '100px 24px 80px', background: '#060818', overflow: 'hidden', textAlign: 'center' }}>
        {/* Hero background image */}
        <Image
          src="/hero-projects.png"
          alt=""
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'center 40%', opacity: 0.32 }}
        />
        {/* Dark gradient overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(6,8,24,0.80) 0%, rgba(6,8,24,0.55) 50%, rgba(6,8,24,0.92) 100%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: -80, right: 100, width: 400, height: 400, background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -60, left: 50, width: 300, height: 300, background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', maxWidth: 700, margin: '0 auto' }}>
          <p style={{ fontSize: 10, fontWeight: 600, color: '#60a5fa', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 20 }}>{t.tag}</p>
          <h1 style={{ fontFamily: 'Syne, system-ui', fontSize: 'clamp(38px, 6vw, 66px)', fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.03em', color: '#f8fafc', marginBottom: 22 }}>
            {t.title1}<br /><span style={{ color: '#60a5fa' }}>{t.title2}</span>
          </h1>
          <p style={{ fontSize: 17, color: 'rgba(148,163,184,0.85)', maxWidth: 520, margin: '0 auto', lineHeight: 1.72 }}>{t.sub}</p>
        </div>
      </section>

      {/* PROJECTS */}
      <section style={{ padding: '60px 24px 80px', background: '#07091c' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
          {PROJECTS.map((p, i) => (
            <div key={p.name} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, overflow: 'hidden', display: 'grid', gridTemplateColumns: i % 2 === 0 ? '320px 1fr' : '1fr 320px', transition: 'all 0.3s', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}
              className="proj-card"
              onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = `${p.accentColor}55`; el.style.boxShadow = `0 0 40px ${p.accentColor}18` }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.boxShadow = 'none'; el.style.borderColor = 'rgba(255,255,255,0.08)' }}>

              {/* Logo panel left */}
              {i % 2 === 0 && <LogoPanel p={p} />}

              {/* Content panel */}
              <div style={{ padding: '36px 32px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ display: 'inline-block', background: `${p.accentColor}18`, border: `1px solid ${p.accentColor}40`, borderRadius: 6, padding: '4px 12px', fontSize: 11, color: p.accentColor, fontWeight: 600, marginBottom: 14, alignSelf: 'flex-start' }}>
                  {lang === 'fr' ? p.subFr : p.subEn}
                </div>
                <h2 style={{ fontFamily: 'Syne, system-ui', fontSize: 32, fontWeight: 800, letterSpacing: '-0.03em', color: '#f8fafc', marginBottom: 12 }}>{p.name}</h2>
                <p style={{ fontSize: 14, color: 'rgba(148,163,184,0.75)', lineHeight: 1.75, marginBottom: 20 }}>{lang === 'fr' ? p.descFr : p.descEn}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                  {p.tags.map(tag => <span key={tag} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 5, padding: '3px 10px', fontSize: 11, color: 'rgba(148,163,184,0.8)' }}>{tag}</span>)}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7, marginBottom: 24 }}>
                  {p.features[lang === 'ar' ? 'en' : lang].map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, color: 'rgba(148,163,184,0.75)' }}>
                      <span style={{ width: 14, height: 14, background: p.accentColor, color: '#fff', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, fontWeight: 900, flexShrink: 0 }}>✓</span>
                      {f}
                    </div>
                  ))}
                </div>
                {p.status === 'soon' && p.link ? (
                  <a href={p.link} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: p.accentColor, color: '#fff', padding: '11px 22px', borderRadius: 8, fontWeight: 700, fontSize: 13, textDecoration: 'none', alignSelf: 'flex-start', boxShadow: `0 4px 20px ${p.accentColor}40` }}>
                    {t.visitBtn} {p.link.replace('https://www.', '').replace('https://', '')} <ExternalLink size={13} />
                  </a>
                ) : (
                  <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: p.accentColor, color: '#fff', padding: '11px 22px', borderRadius: 8, fontWeight: 700, fontSize: 13, textDecoration: 'none', alignSelf: 'flex-start', boxShadow: `0 4px 20px ${p.accentColor}40` }}>
                    {t.similarBtn} <ArrowRight size={13} />
                  </Link>
                )}
              </div>

              {/* Logo panel right */}
              {i % 2 !== 0 && <LogoPanel p={p} />}
            </div>
          ))}
        </div>
      </section>

      {/* MORE */}
      <section style={{ padding: '60px 24px 80px', background: '#060c1f', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ marginBottom: 36 }}>
            <p style={{ fontSize: 10, fontWeight: 600, color: '#60a5fa', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 14 }}>{t.moreTag}</p>
            <h2 style={{ fontFamily: 'Syne, system-ui', fontSize: 'clamp(26px, 3.5vw, 40px)', fontWeight: 800, letterSpacing: '-0.03em', color: '#f8fafc', marginBottom: 10 }}>
              {t.moreTitle1} <span style={{ color: '#60a5fa' }}>{t.moreTitle2}</span>
            </h2>
            <p style={{ fontSize: 15, color: 'rgba(148,163,184,0.75)' }}>{t.moreSub}</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 14 }}>
            {t.others.map(o => (
              <div key={o.name} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: '24px 22px', transition: 'all 0.2s', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'rgba(59,130,246,0.4)'; el.style.boxShadow = '0 8px 24px rgba(59,130,246,0.12)' }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'rgba(255,255,255,0.08)'; el.style.boxShadow = 'none' }}>
                <div style={{ display: 'inline-block', background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)', borderRadius: 4, padding: '3px 9px', fontSize: 10, color: '#60a5fa', marginBottom: 12 }}>{o.tag}</div>
                <h4 style={{ fontFamily: 'Syne, system-ui', fontSize: 15, fontWeight: 700, color: '#f8fafc', marginBottom: 8 }}>{o.name}</h4>
                <p style={{ fontSize: 13, color: 'rgba(148,163,184,0.7)', lineHeight: 1.65 }}>{o.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '70px 24px', background: '#060818' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ background: 'linear-gradient(135deg, #07091c, #0d1340)', borderRadius: 20, padding: '60px 44px', textAlign: 'center', position: 'relative', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ position: 'absolute', width: 350, height: 350, background: '#1a6ef5', borderRadius: '50%', filter: 'blur(100px)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', opacity: 0.1, pointerEvents: 'none' }} />
            <div style={{ position: 'relative' }}>
              <h2 style={{ fontFamily: 'Syne, system-ui', fontSize: 'clamp(26px, 4vw, 40px)', fontWeight: 800, letterSpacing: '-0.03em', color: '#f8fafc', marginBottom: 14 }}>{t.ctaTitle}</h2>
              <p style={{ color: 'rgba(148,163,184,0.75)', fontSize: 15, marginBottom: 32, maxWidth: 400, margin: '0 auto 32px', lineHeight: 1.7 }}>{t.ctaSub}</p>
              <Link href="/contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'linear-gradient(135deg,#1a6ef5,#0050c8)', color: '#fff', padding: '14px 32px', borderRadius: 9, fontWeight: 700, fontSize: 15, textDecoration: 'none', boxShadow: '0 8px 32px rgba(26,110,245,0.4)' }}>
                <ArrowRight size={15} /> {t.ctaBtn}
              </Link>
            </div>
          </div>
        </div>
      </section>
      <style>{`@media(max-width:700px){.proj-card{grid-template-columns:1fr!important}}`}</style>
    </div>
  )
}
