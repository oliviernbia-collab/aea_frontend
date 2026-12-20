import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '../services/api';
import Logo from '../components/Logo';
import Footer from '../components/Footer';
import BoutonRetourHaut from '../components/BoutonRetourHaut';
import affiche from '../assets/AEA2.webp';
import { useAuth } from '../context/AuthContext';
import { TARIFS_DOCUMENTS } from '../constants/documents';

const CATEGORIE_LABEL = {
  annonce_officielle: 'Annonce officielle',
  vie_academique: 'Vie académique',
  culture: 'Culture',
  social: 'Social',
  opportunites: 'Opportunités',
};

const SECTIONS_NAV = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'actions', label: 'Nos actions' },
  { id: 'services', label: 'Services' },
  { id: 'actualites', label: 'Actualités' },
  { id: 'contact', label: 'Contact' },
];

const ACTIONS = [
  { icon: 'fa-graduation-cap', titre: 'Soutien scolaire et académique', texte: "Entraide entre étudiants, partage de cours et accompagnement aux examens." },
  { icon: 'fa-people-group', titre: 'Solidarité entre étudiants', texte: 'Une caisse commune et un réseau pour se soutenir dans les moments difficiles.' },
  { icon: 'fa-gift', titre: 'Projets et initiatives', texte: 'Des activités culturelles, sportives et sociales portées par les membres.' },
  { icon: 'fa-bullhorn', titre: 'Sensibilisation et engagement', texte: 'Des actions citoyennes au service de la communauté d’Assoumoukro.' },
  { icon: 'fa-handshake', titre: 'Accompagnement et orientation', texte: 'Conseils de parcours, opportunités de stages et d’emplois partagées.' },
];

const PLATEFORME = [
  { icon: 'fa-wallet', titre: 'Transparence financière', texte: 'Le solde de la caisse est visible par tous les membres, en temps réel.' },
  { icon: 'fa-table-list', titre: 'Suivi des cotisations', texte: 'Mois par mois, pour chaque membre, avec paiement Mobile Money.' },
  { icon: 'fa-comments', titre: 'Communication centralisée', texte: 'Messages du bureau et actualités réunis en un seul endroit.' },
];

function formatDate(valeur) {
  if (!valeur) return '';
  const d = new Date(String(valeur).replace(' ', 'T'));
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

function Navbar({ user, sectionActive }) {
  const [ouvert, setOuvert] = useState(false);
  const [defile, setDefile] = useState(false);

  useEffect(() => {
    const onScroll = () => setDefile(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Ferme le menu mobile si l'ecran repasse en mode bureau.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => e.matches && setOuvert(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const lienClasse = (id) =>
    `relative rounded-lg px-3 py-2 text-sm font-medium transition ${
      sectionActive === id ? 'text-white' : 'text-blue-100 hover:text-white'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        defile || ouvert ? 'bg-blue-950/95 shadow-lg shadow-blue-950/20 backdrop-blur-md' : 'bg-blue-900'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4" aria-label="Navigation principale">
        <a href="#accueil" className="shrink-0" onClick={() => setOuvert(false)}>
          <Logo size={40} />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {SECTIONS_NAV.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={lienClasse(s.id)} aria-current={sectionActive === s.id ? 'true' : undefined}>
                {s.label}
                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-amber-400 transition-transform duration-300 ${
                    sectionActive === s.id ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          {user ? (
            <Link to="/accueil" className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-amber-600 transition">
              <i className="fa-solid fa-gauge mr-1.5" /> Mon espace
            </Link>
          ) : (
            <>
              <Link to="/connexion" className="rounded-lg px-4 py-2 text-sm font-medium text-white hover:bg-white/10 transition">
                Connexion
              </Link>
              <Link to="/inscription" className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-amber-600 transition">
                Adhérer
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOuvert((o) => !o)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-xl text-white hover:bg-white/10 lg:hidden"
          aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={ouvert}
          aria-controls="menu-mobile"
        >
          <i className={`fa-solid ${ouvert ? 'fa-xmark' : 'fa-bars'}`} />
        </button>
      </nav>

      <div
        id="menu-mobile"
        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 lg:hidden ${ouvert ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="min-h-0">
          <div className="border-t border-white/10 px-4 pb-5 pt-2">
            <ul className="flex flex-col">
              {SECTIONS_NAV.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={() => setOuvert(false)}
                    className={`flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium ${
                      sectionActive === s.id ? 'bg-white/10 text-white' : 'text-blue-100 hover:bg-white/5'
                    }`}
                  >
                    {s.label}
                    <i className="fa-solid fa-chevron-right text-xs opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {user ? (
                <Link to="/accueil" className="col-span-2 rounded-lg bg-amber-500 py-3 text-center font-semibold text-white">
                  <i className="fa-solid fa-gauge mr-1.5" /> Mon espace
                </Link>
              ) : (
                <>
                  <Link to="/connexion" className="rounded-lg border border-white/30 py-3 text-center font-medium text-white">
                    Connexion
                  </Link>
                  <Link to="/inscription" className="rounded-lg bg-amber-500 py-3 text-center font-semibold text-white">
                    Adhérer
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function TitreSection({ surtitre, titre, texte }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">{surtitre}</p>
      <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">{titre}</h2>
      {texte && <p className="mt-3 text-slate-600 dark:text-slate-400">{texte}</p>}
    </div>
  );
}

// Image d'actualite. Les visuels publies sont surtout des affiches en portrait (9:16 et plus) :
// - sur telephone (1 colonne), l'image occupe toute la largeur dans ses vraies proportions, plafonnee
//   a 75 % de la hauteur d'ecran pour ne pas devenir interminable ;
// - a partir de sm (grille), cadre portrait 4:5 commun pour aligner les cartes.
// Dans les deux cas l'image reste entiere (object-contain) ; s'il reste de la place autour, elle
// est comblee par une copie floutee de l'image plutot que par des bandes grises.
function ImageActualite({ src, alt }) {
  return (
    <div className="relative w-full overflow-hidden bg-slate-900 sm:aspect-[4/5]">
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full scale-125 object-cover opacity-70 blur-2xl"
      />
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="relative mx-auto block h-auto max-h-[75vh] w-full object-contain transition-transform duration-500 group-hover:scale-[1.02] sm:h-full sm:max-h-none"
      />
    </div>
  );
}

export default function AccueilPublic() {
  const { user } = useAuth();
  const location = useLocation();
  const [actus, setActus] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [sectionActive, setSectionActive] = useState('accueil');

  useEffect(() => {
    api
      .get('/actualites/publiques')
      .then(({ data }) => setActus(data))
      .catch(() => setActus([]))
      .finally(() => setChargement(false));
  }, []);

  // Lien entrant du type /#actualites (ex. pied de page) : on fait defiler une fois le contenu charge.
  useEffect(() => {
    if (chargement || !location.hash) return;
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  }, [chargement, location.hash]);

  // Met en surbrillance, dans la barre de navigation, la section actuellement a l'ecran.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((e) => e.isIntersecting && setSectionActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    SECTIONS_NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <Navbar user={user} sectionActive={sectionActive} />

      {/* HERO */}
      <section id="accueil" className="relative scroll-mt-16 overflow-hidden bg-gradient-to-br from-blue-900 via-blue-900 to-blue-950 text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-amber-500/20 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:py-20 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-blue-100">
              <span className="h-2 w-2 rounded-full bg-amber-400" /> Ensemble pour un avenir meilleur
            </span>
            <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
              L'AEA, plus qu'une association,{' '}
              <span className="text-amber-400">une grande famille</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-blue-100 sm:text-lg lg:mx-0">
              L'Association des Étudiants d'Assoumoukro réunit les étudiants autour de l'entraide, de la culture et de
              la réussite académique. Suivez la caisse, vos cotisations et toute l'actualité de l'AEA en ligne.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              {user ? (
                <Link to="/accueil" className="rounded-xl bg-amber-500 px-6 py-3 font-semibold text-white shadow-lg shadow-amber-500/30 hover:bg-amber-600 transition">
                  <i className="fa-solid fa-gauge mr-2" /> Accéder à mon espace
                </Link>
              ) : (
                <>
                  <Link to="/inscription" className="rounded-xl bg-amber-500 px-6 py-3 font-semibold text-white shadow-lg shadow-amber-500/30 hover:bg-amber-600 transition">
                    <i className="fa-solid fa-user-plus mr-2" /> Devenir membre
                  </Link>
                  <Link to="/connexion" className="rounded-xl border border-white/30 bg-white/5 px-6 py-3 font-semibold text-white hover:bg-white/10 transition">
                    <i className="fa-solid fa-right-to-bracket mr-2" /> Se connecter
                  </Link>
                </>
              )}
            </div>

            <dl className="mx-auto mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6 lg:mx-0">
              {[
                ['Étudier', 'avec ambition'],
                ["S'entraider", 'avec solidarité'],
                ['Réussir', 'ensemble'],
              ].map(([t, s]) => (
                <div key={t}>
                  <dt className="font-bold text-white">{t}</dt>
                  <dd className="text-xs text-blue-200">{s}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-xs sm:max-w-sm">
              <div aria-hidden="true" className="absolute -inset-3 rotate-3 rounded-3xl bg-amber-500/30" />
              <img
                src={affiche}
                alt="Affiche de l'AEA : L'AEA, plus qu'une association, une grande famille au service des étudiants d'Assoumoukro"
                width="900"
                height="1349"
                fetchPriority="high"
                className="relative h-auto w-full rounded-2xl shadow-2xl ring-1 ring-white/20"
              />
            </div>
          </div>
        </div>
      </section>

      {/* NOS ACTIONS */}
      <section id="actions" className="scroll-mt-16 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <TitreSection
            surtitre="Nos actions"
            titre="Au service des étudiants d'Assoumoukro"
            texte="Cinq engagements qui guident l'association au quotidien."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ACTIONS.map((a) => (
              <div
                key={a.titre}
                className="group rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-900 text-xl text-white transition group-hover:bg-amber-500">
                  <i className={`fa-solid ${a.icon}`} />
                </div>
                <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">{a.titre}</h3>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{a.texte}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-4 rounded-3xl bg-blue-900 p-6 text-white sm:grid-cols-3 sm:p-8">
            {PLATEFORME.map((p) => (
              <div key={p.titre} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber-400">
                  <i className={`fa-solid ${p.icon}`} />
                </div>
                <div>
                  <p className="font-semibold">{p.titre}</p>
                  <p className="mt-1 text-sm text-blue-200">{p.texte}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="scroll-mt-16 bg-white py-16 sm:py-20 dark:bg-slate-800/40">
        <div className="mx-auto max-w-6xl px-4">
          <TitreSection
            surtitre="Services ouverts à tous"
            titre="Votre CV et votre carte de visite en PDF"
            texte="Choisissez un modèle, remplissez vos informations, payez par Mobile Money et téléchargez votre document."
          />
          <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
            {[
              { to: '/documents/cv', icon: 'fa-file-lines', titre: 'Je veux un CV', texte: 'Des modèles professionnels prêts à envoyer aux recruteurs.', prix: TARIFS_DOCUMENTS.cv },
              { to: '/documents/carte-visite', icon: 'fa-address-card', titre: 'Je veux une carte de visite', texte: 'Une carte élégante, prête à imprimer ou à partager.', prix: TARIFS_DOCUMENTS.carte_visite },
            ].map((s) => (
              <Link
                key={s.to}
                to={s.to}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:border-amber-400 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500 text-xl text-white">
                    <i className={`fa-solid ${s.icon}`} />
                  </div>
                  <span className="rounded-full bg-blue-900 px-3 py-1 text-sm font-bold text-white">{s.prix} FCFA</span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">{s.titre}</h3>
                <p className="mt-1 flex-1 text-sm text-slate-500 dark:text-slate-400">{s.texte}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-900 dark:text-amber-400">
                  Commencer <i className="fa-solid fa-arrow-right transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ACTUALITES */}
      <section id="actualites" className="scroll-mt-16 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <TitreSection surtitre="Actualités" titre="La vie de l'association" texte="Annonces officielles, vie académique et opportunités." />

          {chargement ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="animate-pulse overflow-hidden rounded-2xl bg-white shadow-sm dark:bg-slate-800">
                  <div className="aspect-[4/5] bg-slate-200 dark:bg-slate-700" />
                  <div className="space-y-2 p-5">
                    <div className="h-3 w-1/3 rounded bg-slate-200 dark:bg-slate-700" />
                    <div className="h-4 w-3/4 rounded bg-slate-200 dark:bg-slate-700" />
                    <div className="h-3 w-full rounded bg-slate-200 dark:bg-slate-700" />
                  </div>
                </div>
              ))}
            </div>
          ) : actus.length === 0 ? (
            <div className="mx-auto max-w-md rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-slate-700">
              <i className="fa-regular fa-newspaper text-3xl" />
              <p className="mt-3 text-sm">Aucune actualité publiée pour le moment.</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {actus.map((a) => {
                const date = formatDate(a.created_at);
                const contenu = (
                  <>
                    {a.image ? (
                      <ImageActualite src={a.image} alt={a.titre} />
                    ) : (
                      <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-blue-900 to-blue-950">
                        <i className="fa-regular fa-newspaper text-4xl text-white/40" />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-medium text-blue-800 dark:bg-blue-900/40 dark:text-blue-200">
                          {CATEGORIE_LABEL[a.categorie] || 'Actualité'}
                        </span>
                        {a.epingle === 1 && (
                          <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
                            <i className="fa-solid fa-thumbtack" /> Épinglé
                          </span>
                        )}
                      </div>
                      <h3 className="font-semibold leading-snug text-slate-900 dark:text-white">{a.titre}</h3>
                      <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-500 dark:text-slate-400">{a.texte}</p>
                      {date && (
                        <p className="mt-4 text-xs text-slate-400">
                          <i className="fa-regular fa-calendar mr-1" /> {date}
                        </p>
                      )}
                    </div>
                  </>
                );
                const className =
                  'group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800';
                return user ? (
                  <Link key={a.id} to={`/actualites/${a.id}`} className={`${className} transition hover:-translate-y-1 hover:shadow-lg`}>
                    {contenu}
                  </Link>
                ) : (
                  <article key={a.id} className={className}>
                    {contenu}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* APPEL A L'ACTION */}
      {!user && (
        <section className="px-4 pb-16">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-amber-500 to-amber-600 p-8 text-center text-white shadow-xl sm:p-10 md:flex-row md:text-left">
            <div>
              <h2 className="text-2xl font-bold">Ensemble, bâtissons notre avenir !</h2>
              <p className="mt-2 text-amber-50">Rejoignez l'AEA et accédez à votre espace membre.</p>
            </div>
            <Link to="/inscription" className="shrink-0 rounded-xl bg-white px-6 py-3 font-semibold text-amber-600 shadow hover:bg-amber-50 transition">
              Adhérer maintenant <i className="fa-solid fa-arrow-right ml-1" />
            </Link>
          </div>
        </section>
      )}

      <div id="contact" className="scroll-mt-16">
        <Footer />
      </div>
      <BoutonRetourHaut />
    </div>
  );
}
