import React, { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  ArrowLeft,
  Check,
  LogIn,
  LogOut,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { auth, googleProvider } from '../firebase';
import {
  fetchWhatsAppInquiries,
  updateWhatsAppInquiry,
} from '../services/inquiryService';
import { InquiryStatus, Language, WhatsAppInquiry } from '../types/tour';

const OWNER_EMAIL = 'khalidaitihya2@gmail.com';

interface AdminInquiriesPageProps {
  lang: Language;
  onBackHome: () => void;
}

const STATUS_LABELS: Record<InquiryStatus, { en: string; fr: string }> = {
  new: { en: 'New Lead', fr: 'Nouvelle Demande' },
  confirmed: { en: 'Confirmed with Partner', fr: 'Confirmé Partenaire' },
  completed: { en: 'Completed & Paid', fr: 'Terminé & Payé' },
  cancelled: { en: 'Cancelled', fr: 'Annulé' },
};

export const AdminInquiriesPage: React.FC<AdminInquiriesPageProps> = ({
  lang,
  onBackHome,
}) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [inquiries, setInquiries] = useState<WhatsAppInquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [dataError, setDataError] = useState('');
  const [statusFilter, setStatusFilter] = useState<InquiryStatus | 'all'>('all');
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<
    Record<
      string,
      {
        status: InquiryStatus;
        partnerName: string;
        commissionEur: string;
        adminNotes: string;
      }
    >
  >({});

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const isOwner = Boolean(
    user && user.emailVerified && user.email?.toLowerCase() === OWNER_EMAIL
  );

  const loadInquiries = async () => {
    if (!isOwner) return;
    setLoading(true);
    setDataError('');
    try {
      const items = await fetchWhatsAppInquiries();
      setInquiries(items);
      const nextDrafts: typeof drafts = {};
      for (const item of items) {
        nextDrafts[item.id] = {
          status: item.status,
          partnerName: item.partnerName || '',
          commissionEur: String(item.commissionEur ?? 0),
          adminNotes: item.adminNotes || '',
        };
      }
      setDrafts(nextDrafts);
    } catch {
      setDataError(
        lang === 'fr'
          ? 'Impossible de charger les demandes pour le moment. Réessayez dans quelques secondes.'
          : 'Unable to load inquiries right now. Please try refreshing in a moment.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authReady && isOwner) {
      void loadInquiries();
    }
  }, [authReady, isOwner]);

  const handleGoogleLogin = async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : 'Unable to sign in with Google.'
      );
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setInquiries([]);
  };

  const handleSaveRow = async (inquiryId: string) => {
    const draft = drafts[inquiryId];
    if (!draft) return;
    setSavingId(inquiryId);
    setSavedId(null);
    setDataError('');
    try {
      const parsedCommission = Math.max(0, Number(draft.commissionEur) || 0);
      await updateWhatsAppInquiry(inquiryId, {
        status: draft.status,
        partnerName: draft.partnerName,
        commissionEur: parsedCommission,
        adminNotes: draft.adminNotes,
      });
      setInquiries((prev) =>
        prev.map((row) =>
          row.id === inquiryId
            ? {
                ...row,
                status: draft.status,
                partnerName: draft.partnerName,
                commissionEur: parsedCommission,
                adminNotes: draft.adminNotes,
              }
            : row
        )
      );
      setSavedId(inquiryId);
    } catch {
      setDataError(
        lang === 'fr'
          ? 'Échec de l’enregistrement des modifications. Vérifiez votre connexion.'
          : 'Unable to save changes. Please verify your connection and try again.'
      );
    } finally {
      setSavingId(null);
    }
  };

  const filteredInquiries = useMemo(() => {
    if (statusFilter === 'all') return inquiries;
    return inquiries.filter((i) => i.status === statusFilter);
  }, [inquiries, statusFilter]);

  const stats = useMemo(() => {
    const totalLeads = inquiries.length;
    const confirmedCount = inquiries.filter(
      (i) => i.status === 'confirmed' || i.status === 'completed'
    ).length;
    const totalCommission = inquiries.reduce(
      (acc, i) =>
        i.status === 'cancelled' ? acc : acc + (Number(i.commissionEur) || 0),
      0
    );
    const totalEstimatedVolume = inquiries.reduce(
      (acc, i) =>
        i.status === 'cancelled' ? acc : acc + (Number(i.estimatedEur) || 0),
      0
    );
    return {
      totalLeads,
      confirmedCount,
      totalCommission,
      totalEstimatedVolume,
    };
  }, [inquiries]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-zinc-200">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700 hover:text-blue-800 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'fr' ? 'Retour au Site' : 'Back to Website'}</span>
        </button>

        {user && (
          <div className="flex items-center gap-4 text-xs text-zinc-600">
            <span>{user.email}</span>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-100 text-zinc-800 font-medium cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{lang === 'fr' ? 'Déconnexion' : 'Sign Out'}</span>
            </button>
          </div>
        )}
      </div>

      {!authReady ? (
        <div className="bg-white border border-zinc-200 rounded-2xl p-10 text-center text-sm text-zinc-600">
          {lang === 'fr' ? 'Chargement de l’authentification...' : 'Checking authentication...'}
        </div>
      ) : !user ? (
        <div className="max-w-lg mx-auto bg-white border border-zinc-200 rounded-2xl p-8 text-center space-y-5">
          <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-800 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-2xl font-semibold text-zinc-950">
              {lang === 'fr'
                ? 'Suivi des Demandes & Commissions'
                : 'Partner Commission & Inquiry Log'}
            </h1>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {lang === 'fr'
                ? 'Connectez-vous avec votre compte Google propriétaire pour consulter les demandes WhatsApp reçues et suivre vos commissions partenaires.'
                : 'Sign in with your verified owner Google account to review incoming WhatsApp tour inquiries and track partner commissions.'}
            </p>
          </div>

          {authError && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">
              {authError}
            </p>
          )}

          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full px-5 py-3 text-sm font-semibold text-white bg-blue-800 rounded-xl hover:bg-blue-900 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            <span>
              {lang === 'fr' ? 'Se connecter avec Google' : 'Sign in with Google'}
            </span>
          </button>
        </div>
      ) : !isOwner ? (
        <div className="max-w-lg mx-auto bg-white border border-zinc-200 rounded-2xl p-8 text-center space-y-4">
          <h1 className="font-display text-2xl font-semibold text-zinc-950">
            {lang === 'fr' ? 'Accès Propriétaire Requis' : 'Owner Access Required'}
          </h1>
          <p className="text-sm text-zinc-600 leading-relaxed">
            {lang === 'fr'
              ? `Vous êtes connecté avec ${user.email}. Cet espace est réservé au compte propriétaire Momo Morocco Tours.`
              : `Signed in as ${user.email}. This commission dashboard is restricted to the Momo Morocco Tours owner account.`}
          </p>
          <button
            type="button"
            onClick={handleSignOut}
            className="px-5 py-2.5 text-sm font-medium text-zinc-900 bg-zinc-100 hover:bg-zinc-200 rounded-lg cursor-pointer"
          >
            {lang === 'fr' ? 'Changer de compte' : 'Switch Account'}
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-blue-800 mb-1">
                Momo Morocco Tours · Admin
              </p>
              <h1 className="font-display text-3xl font-semibold text-zinc-950">
                {lang === 'fr'
                  ? 'Demandes WhatsApp & Commissions'
                  : 'WhatsApp Leads & Partner Commissions'}
              </h1>
            </div>

            <button
              type="button"
              onClick={() => void loadInquiries()}
              disabled={loading}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-zinc-800 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-100 cursor-pointer disabled:opacity-50 self-start"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>{lang === 'fr' ? 'Actualiser' : 'Refresh'}</span>
            </button>
          </div>

          {dataError && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">
              {dataError}
            </p>
          )}

          {/* 4-Card Summary Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-zinc-200 rounded-xl p-5">
              <p className="text-xs text-zinc-500">
                {lang === 'fr' ? 'Total Demandes' : 'Total WhatsApp Leads'}
              </p>
              <p className="font-display text-2xl font-semibold text-zinc-950 mt-1 tabular-nums">
                {stats.totalLeads}
              </p>
            </div>
            <div className="bg-white border border-zinc-200 rounded-xl p-5">
              <p className="text-xs text-zinc-500">
                {lang === 'fr' ? 'Confirmés / Terminés' : 'Confirmed / Completed'}
              </p>
              <p className="font-display text-2xl font-semibold text-zinc-950 mt-1 tabular-nums">
                {stats.confirmedCount}
              </p>
            </div>
            <div className="bg-white border border-zinc-200 rounded-xl p-5">
              <p className="text-xs text-zinc-500">
                {lang === 'fr' ? 'Volume Estimé' : 'Estimated Booking Value'}
              </p>
              <p className="font-display text-2xl font-semibold text-zinc-950 mt-1 tabular-nums">
                €{stats.totalEstimatedVolume}
              </p>
            </div>
            <div className="bg-white border border-zinc-200 rounded-xl p-5">
              <p className="text-xs text-zinc-500">
                {lang === 'fr' ? 'Commissions Enregistrées' : 'Logged Commissions'}
              </p>
              <p className="font-display text-2xl font-semibold text-emerald-700 mt-1 tabular-nums">
                €{stats.totalCommission}
              </p>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'new', 'confirmed', 'completed', 'cancelled'] as const).map(
              (statusKey) => (
                <button
                  key={statusKey}
                  type="button"
                  onClick={() => setStatusFilter(statusKey)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                    statusFilter === statusKey
                      ? 'bg-zinc-950 text-white'
                      : 'bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-100'
                  }`}
                >
                  {statusKey === 'all'
                    ? lang === 'fr'
                      ? 'Toutes'
                      : 'All Leads'
                    : STATUS_LABELS[statusKey][lang]}
                </button>
              )
            )}
          </div>

          {/* Inquiry List */}
          {filteredInquiries.length === 0 ? (
            <div className="bg-white border border-zinc-200 rounded-2xl p-10 text-center space-y-2">
              <p className="text-base font-semibold text-zinc-950">
                {lang === 'fr'
                  ? 'Aucune demande enregistrée pour ce filtre'
                  : 'No WhatsApp inquiries recorded yet'}
              </p>
              <p className="text-sm text-zinc-600 max-w-md mx-auto">
                {lang === 'fr'
                  ? 'Chaque fois qu’un visiteur clique sur « Réserver sur WhatsApp » sur une fiche circuit, sa demande apparaît automatiquement ici.'
                  : 'Whenever a visitor clicks "Book Now on WhatsApp" on a tour page, the trip date, guest count, and pickup details are logged here automatically.'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredInquiries.map((item) => {
                const draft = drafts[item.id] || {
                  status: item.status,
                  partnerName: item.partnerName || '',
                  commissionEur: String(item.commissionEur ?? 0),
                  adminNotes: item.adminNotes || '',
                };
                return (
                  <div
                    key={item.id}
                    className="bg-white border border-zinc-200 rounded-xl p-6 space-y-4"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-zinc-100">
                      <div>
                        <p className="text-xs font-medium text-zinc-500 tabular-nums">
                          {item.inquiryRef} · {item.travelDate} · {item.guests}{' '}
                          {lang === 'fr' ? 'voyageurs' : 'guests'} ·{' '}
                          {item.travelType === 'private'
                            ? lang === 'fr'
                              ? 'Privé'
                              : 'Private'
                            : lang === 'fr'
                            ? 'Petit Groupe'
                            : 'Small Group'}{' '}
                          · Est. €{item.estimatedEur}
                        </p>
                        <h2 className="text-lg font-semibold text-zinc-950 mt-1">
                          {item.tourTitle}
                        </h2>
                      </div>

                      <span className="text-xs font-semibold text-blue-800">
                        {STATUS_LABELS[item.status][lang]}
                      </span>
                    </div>

                    {(item.travelerName || item.pickupLocation || item.notes) && (
                      <div className="text-xs text-zinc-600 space-y-1 bg-zinc-50 border border-zinc-200 rounded-lg p-3.5">
                        {item.travelerName && (
                          <p>
                            <span className="font-semibold text-zinc-800">
                              {lang === 'fr' ? 'Voyageur : ' : 'Traveler: '}
                            </span>
                            {item.travelerName}
                          </p>
                        )}
                        {item.pickupLocation && (
                          <p>
                            <span className="font-semibold text-zinc-800">
                              {lang === 'fr' ? 'Prise en charge : ' : 'Pickup: '}
                            </span>
                            {item.pickupLocation}
                          </p>
                        )}
                        {item.notes && (
                          <p>
                            <span className="font-semibold text-zinc-800">
                              {lang === 'fr' ? 'Message : ' : 'Notes: '}
                            </span>
                            {item.notes}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
                      <div>
                        <label className="block text-xs font-medium text-zinc-600 mb-1">
                          {lang === 'fr' ? 'Statut' : 'Status'}
                        </label>
                        <select
                          value={draft.status}
                          onChange={(e) =>
                            setDrafts((prev) => ({
                              ...prev,
                              [item.id]: {
                                ...draft,
                                status: e.target.value as InquiryStatus,
                              },
                            }))
                          }
                          className="w-full px-3 py-2 text-xs bg-white border border-zinc-300 rounded-lg text-zinc-900"
                        >
                          <option value="new">{STATUS_LABELS.new[lang]}</option>
                          <option value="confirmed">
                            {STATUS_LABELS.confirmed[lang]}
                          </option>
                          <option value="completed">
                            {STATUS_LABELS.completed[lang]}
                          </option>
                          <option value="cancelled">
                            {STATUS_LABELS.cancelled[lang]}
                          </option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-zinc-600 mb-1">
                          {lang === 'fr' ? 'Partenaire Local' : 'Local Partner'}
                        </label>
                        <input
                          type="text"
                          value={draft.partnerName}
                          onChange={(e) =>
                            setDrafts((prev) => ({
                              ...prev,
                              [item.id]: { ...draft, partnerName: e.target.value },
                            }))
                          }
                          placeholder={
                            lang === 'fr' ? 'Nom du partenaire' : 'Partner / Driver'
                          }
                          className="w-full px-3 py-2 text-xs bg-white border border-zinc-300 rounded-lg text-zinc-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-zinc-600 mb-1">
                          {lang === 'fr' ? 'Commission (€)' : 'Commission (€)'}
                        </label>
                        <input
                          type="number"
                          min={0}
                          max={10000}
                          value={draft.commissionEur}
                          onChange={(e) =>
                            setDrafts((prev) => ({
                              ...prev,
                              [item.id]: { ...draft, commissionEur: e.target.value },
                            }))
                          }
                          className="w-full px-3 py-2 text-xs bg-white border border-zinc-300 rounded-lg text-zinc-900 tabular-nums"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-zinc-600 mb-1">
                          {lang === 'fr' ? 'Note Interne' : 'Internal Note'}
                        </label>
                        <input
                          type="text"
                          value={draft.adminNotes}
                          onChange={(e) =>
                            setDrafts((prev) => ({
                              ...prev,
                              [item.id]: { ...draft, adminNotes: e.target.value },
                            }))
                          }
                          placeholder={
                            lang === 'fr' ? 'Détails paiement...' : 'Notes...'
                          }
                          className="w-full px-3 py-2 text-xs bg-white border border-zinc-300 rounded-lg text-zinc-900"
                        />
                      </div>

                      <button
                        type="button"
                        disabled={savingId === item.id}
                        onClick={() => void handleSaveRow(item.id)}
                        className="px-4 py-2 text-xs font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                      >
                        {savedId === item.id && <Check className="w-3.5 h-3.5" />}
                        <span>
                          {savingId === item.id
                            ? lang === 'fr'
                              ? 'Enregistrement...'
                              : 'Saving...'
                            : savedId === item.id
                            ? lang === 'fr'
                              ? 'Enregistré'
                              : 'Saved'
                            : lang === 'fr'
                            ? 'Enregistrer'
                            : 'Save'}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
