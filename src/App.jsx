import { useState, useEffect } from 'react';
import { Search, Plus, Trash2, Edit3, Globe, Home, MapPin, X, Save, Bell, ChevronDown, Train, Loader2, AlertCircle, CheckCircle } from 'lucide-react';

const API_URL = 'https://housing-search-backend-production.up.railway.app';
const USER_ID = 'd12a7fee-9194-4054-9f96-805aa7b0faca';

const translations = {
  fr: {
    title: "Recherche de Logements",
    subtitle: "Canton de Vaud, Suisse",
    newSearch: "Nouvelle recherche",
    savedSearches: "Recherches sauvegardées",
    noSearches: "Aucune recherche sauvegardée",
    createFirst: "Créez votre première recherche",
    searchName: "Nom de la recherche",
    location: "Localisation",
    radius: "Rayon",
    maxPrice: "Prix maximum (CHF/mois)",
    chargesIncluded: "Charges comprises",
    minRooms: "Pièces minimum",
    minArea: "Surface minimum (m²)",
    transport: "Proximité transports",
    busStation: "Arrêt de bus",
    trainStation: "Gare",
    condition: "État du logement",
    any: "Tous",
    new: "Neuf",
    renovated: "Rénové",
    newOrRenovated: "Neuf ou rénové",
    priorityHLM: "Priorité HLM",
    hlmInfo: "Habitation à Loyer Modéré",
    save: "Sauvegarder",
    cancel: "Annuler",
    search: "Rechercher",
    results: "Résultats",
    noResults: "Aucun résultat trouvé",
    alerts: "Alertes email",
    email: "Adresse email",
    frequency: "Fréquence",
    weekly: "Hebdomadaire",
    daily: "Quotidien",
    saveAlerts: "Sauvegarder alertes",
    rooms: "pièces",
    month: "mois",
    viewListing: "Voir l'annonce",
    nearTransport: "Proche transports",
    available: "Disponible",
    filters: "Filtres actifs",
    back: "Retour",
    loading: "Chargement...",
    error: "Erreur",
    saved: "Sauvegardé!"
  },
  en: {
    title: "Housing Search",
    subtitle: "Canton of Vaud, Switzerland",
    newSearch: "New search",
    savedSearches: "Saved searches",
    noSearches: "No saved searches",
    createFirst: "Create your first search",
    searchName: "Search name",
    location: "Location",
    radius: "Radius",
    maxPrice: "Maximum price (CHF/month)",
    chargesIncluded: "Charges included",
    minRooms: "Minimum rooms",
    minArea: "Minimum area (m²)",
    transport: "Transport proximity",
    busStation: "Bus stop",
    trainStation: "Train station",
    condition: "Property condition",
    any: "Any",
    new: "New",
    renovated: "Renovated",
    newOrRenovated: "New or renovated",
    priorityHLM: "HLM Priority",
    hlmInfo: "Affordable Housing",
    save: "Save",
    cancel: "Cancel",
    search: "Search",
    results: "Results",
    noResults: "No results found",
    alerts: "Email alerts",
    email: "Email address",
    frequency: "Frequency",
    weekly: "Weekly",
    daily: "Daily",
    saveAlerts: "Save alerts",
    rooms: "rooms",
    month: "month",
    viewListing: "View listing",
    nearTransport: "Near transport",
    available: "Available",
    filters: "Active filters",
    back: "Back",
    loading: "Loading...",
    error: "Error",
    saved: "Saved!"
  },
  es: {
    title: "Búsqueda de Viviendas",
    subtitle: "Cantón de Vaud, Suiza",
    newSearch: "Nueva búsqueda",
    savedSearches: "Búsquedas guardadas",
    noSearches: "No hay búsquedas guardadas",
    createFirst: "Crea tu primera búsqueda",
    searchName: "Nombre de la búsqueda",
    location: "Ubicación",
    radius: "Radio",
    maxPrice: "Precio máximo (CHF/mes)",
    chargesIncluded: "Cargos incluidos",
    minRooms: "Habitaciones mínimas",
    minArea: "Superficie mínima (m²)",
    transport: "Cercanía transporte",
    busStation: "Parada de bus",
    trainStation: "Estación de tren",
    condition: "Estado del inmueble",
    any: "Todos",
    new: "Nuevo",
    renovated: "Renovado",
    newOrRenovated: "Nuevo o renovado",
    priorityHLM: "Prioridad HLM",
    hlmInfo: "Vivienda de Alquiler Moderado",
    save: "Guardar",
    cancel: "Cancelar",
    search: "Buscar",
    results: "Resultados",
    noResults: "No se encontraron resultados",
    alerts: "Alertas por email",
    email: "Correo electrónico",
    frequency: "Frecuencia",
    weekly: "Semanal",
    daily: "Diario",
    saveAlerts: "Guardar alertas",
    rooms: "habitaciones",
    month: "mes",
    viewListing: "Ver anuncio",
    nearTransport: "Cerca de transporte",
    available: "Disponible",
    filters: "Filtros activos",
    back: "Volver",
    loading: "Cargando...",
    error: "Error",
    saved: "¡Guardado!"
  }
};

const api = {
  async getSearches() {
    const res = await fetch(`${API_URL}/api/searches?userId=${USER_ID}`);
    if (!res.ok) throw new Error('Failed');
    return res.json();
  },
  async createSearch(data) {
    const res = await fetch(`${API_URL}/api/searches`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, userId: USER_ID })
    });
    if (!res.ok) throw new Error('Failed');
    return res.json();
  },
  async updateSearch(id, data) {
    const res = await fetch(`${API_URL}/api/searches/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Failed');
    return res.json();
  },
  async deleteSearch(id) {
    const res = await fetch(`${API_URL}/api/searches/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed');
    return res.json();
  },
  async getResults(searchId) {
    const res = await fetch(`${API_URL}/api/searches/${searchId}/results`);
    if (!res.ok) throw new Error('Failed');
    return res.json();
  },
  async saveAlerts(email, frequency) {
    const res = await fetch(`${API_URL}/api/alerts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: USER_ID, email, frequency })
    });
    if (!res.ok) throw new Error('Failed');
    return res.json();
  }
};

export default function App() {
  const [lang, setLang] = useState('fr');
  const [view, setView] = useState('main');
  const [searches, setSearches] = useState([]);
  const [currentSearch, setCurrentSearch] = useState(null);
  const [editingSearch, setEditingSearch] = useState(null);
  const [results, setResults] = useState([]);
  const [alerts, setAlerts] = useState({ email: '', frequency: 'weekly' });
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  
  const t = translations[lang];
  
  const defaultSearch = {
    name: '',
    location: 'Givrins (1271)',
    locationLat: 46.4267,
    locationLng: 6.1789,
    radiusKm: 10,
    maxPrice: 3000,
    chargesIncluded: true,
    minRooms: 4.5,
    minArea: 100,
    nearBus: true,
    nearTrain: true,
    condition: 'newOrRenovated',
    priorityHlm: true
  };

  useEffect(() => {
    loadSearches();
  }, []);

  const loadSearches = async () => {
    setLoading(true);
    try {
      const data = await api.getSearches();
      setSearches(data);
    } catch (err) {
      setError(t.error);
    } finally {
      setLoading(false);
    }
  };

  const showSuccess = (msg) => {
    setSuccess(msg);
    setTimeout(() => setSuccess(null), 3000);
  };

  const handleNewSearch = () => {
    setEditingSearch({ ...defaultSearch, id: `temp-${Date.now()}` });
    setView('edit');
  };

  const handleEditSearch = (search) => {
    setEditingSearch({ ...search });
    setView('edit');
  };

  const handleSaveSearch = async () => {
    if (!editingSearch.name.trim()) return;
    setLoading(true);
    try {
      const isNew = String(editingSearch.id).startsWith('temp-');
      let saved;
      if (isNew) {
        const { id, ...data } = editingSearch;
        saved = await api.createSearch(data);
        setSearches([...searches, saved]);
      } else {
        saved = await api.updateSearch(editingSearch.id, editingSearch);
        setSearches(searches.map(s => s.id === saved.id ? saved : s));
      }
      showSuccess(t.saved);
      setEditingSearch(null);
      setView('main');
    } catch (err) {
      setError(t.error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSearch = async (id) => {
    try {
      await api.deleteSearch(id);
      setSearches(searches.filter(s => s.id !== id));
    } catch (err) {
      setError(t.error);
    }
  };

  const handleSearch = async (search) => {
    setCurrentSearch(search);
    setLoading(true);
    setView('results');
    try {
      const { listings } = await api.getResults(search.id);
      setResults(listings || []);
    } catch (err) {
      setError(t.error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAlerts = async () => {
    if (!alerts.email) return;
    setLoading(true);
    try {
      await api.saveAlerts(alerts.email, alerts.frequency);
      showSuccess(t.saved);
    } catch (err) {
      setError(t.error);
    } finally {
      setLoading(false);
    }
  };

  const langNames = { fr: 'Français', en: 'English', es: 'Español' };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {error && (
        <div className="fixed top-4 right-4 bg-red-100 border border-red-300 text-red-800 px-4 py-3 rounded-lg flex items-center gap-2 shadow-lg z-50">
          <AlertCircle className="w-5 h-5" />
          {error}
          <button onClick={() => setError(null)}><X className="w-4 h-4" /></button>
        </div>
      )}
      {success && (
        <div className="fixed top-4 right-4 bg-green-100 border border-green-300 text-green-800 px-4 py-3 rounded-lg flex items-center gap-2 shadow-lg z-50">
          <CheckCircle className="w-5 h-5" />
          {success}
        </div>
      )}

      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Home className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">{t.title}</h1>
              <p className="text-sm text-slate-500">{t.subtitle}</p>
            </div>
          </div>
          <div className="relative">
            <button onClick={() => setShowLangMenu(!showLangMenu)} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50">
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">{langNames[lang]}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            {showLangMenu && (
              <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg border py-1 z-50">
                {Object.entries(langNames).map(([code, name]) => (
                  <button key={code} onClick={() => { setLang(code); setShowLangMenu(false); }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 ${lang === code ? 'text-blue-600 font-medium' : ''}`}>
                    {name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        {view === 'main' && (
          <div className="space-y-6">
            <button onClick={handleNewSearch} className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-xl font-medium shadow-lg">
              <Plus className="w-5 h-5" />
              {t.newSearch}
            </button>

            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
              <div className="px-5 py-4 border-b">
                <h2 className="font-semibold">{t.savedSearches}</h2>
              </div>
              {searches.length === 0 ? (
                <div className="px-5 py-12 text-center">
                  <Search className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500">{t.noSearches}</p>
                  <p className="text-sm text-slate-400">{t.createFirst}</p>
                </div>
              ) : (
                <div className="divide-y">
                  {searches.map(search => (
                    <div key={search.id} className="px-5 py-4 hover:bg-slate-50">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h3 className="font-medium">{search.name}</h3>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <span className="text-xs bg-slate-100 px-2 py-1 rounded-full">
                              <MapPin className="w-3 h-3 inline" /> {search.radius_km}km
                            </span>
                            <span className="text-xs bg-slate-100 px-2 py-1 rounded-full">≤ CHF {search.max_price}</span>
                            <span className="text-xs bg-slate-100 px-2 py-1 rounded-full">≥ {search.min_rooms} {t.rooms}</span>
                            {search.priority_hlm && <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">HLM</span>}
                          </div>
                        </div>
                        <div className="flex gap-2 ml-4">
                          <button onClick={() => handleSearch(search)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                            <Search className="w-5 h-5" />
                          </button>
                          <button onClick={() => handleEditSearch(search)} className="p-2 hover:bg-slate-100 rounded-lg">
                            <Edit3 className="w-5 h-5" />
                          </button>
                          <button onClick={() => handleDeleteSearch(search.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
              <div className="px-5 py-4 border-b flex items-center gap-2">
                <Bell className="w-5 h-5 text-blue-600" />
                <h2 className="font-semibold">{t.alerts}</h2>
              </div>
              <div className="px-5 py-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">{t.email}</label>
                  <input type="email" value={alerts.email} onChange={(e) => setAlerts({ ...alerts, email: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">{t.frequency}</label>
                  <select value={alerts.frequency} onChange={(e) => setAlerts({ ...alerts, frequency: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                    <option value="weekly">{t.weekly}</option>
                    <option value="daily">{t.daily}</option>
                  </select>
                </div>
                <button onClick={handleSaveAlerts} disabled={!alerts.email} className="w-full bg-slate-800 hover:bg-slate-900 disabled:bg-slate-400 text-white py-2 rounded-lg font-medium">
                  {t.saveAlerts}
                </button>
              </div>
            </div>
          </div>
        )}

        {view === 'edit' && editingSearch && (
          <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className="px-5 py-4 border-b flex items-center justify-between">
              <h2 className="font-semibold">{editingSearch.name || t.newSearch}</h2>
              <button onClick={() => { setView('main'); setEditingSearch(null); }} className="p-2">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="px-5 py-4 space-y-5">
              <div>
                <label className="block text-sm font-medium mb-1">{t.searchName} *</label>
                <input type="text" value={editingSearch.name} onChange={(e) => setEditingSearch({ ...editingSearch, name: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">{t.location}</label>
                  <input type="text" value={editingSearch.location} onChange={(e) => setEditingSearch({ ...editingSearch, location: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">{t.radius} (km)</label>
                  <input type="number" value={editingSearch.radiusKm} onChange={(e) => setEditingSearch({ ...editingSearch, radiusKm: Number(e.target.value) })}
                    className="w-full px-4 py-2 border rounded-lg outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">{t.maxPrice}</label>
                  <input type="number" value={editingSearch.maxPrice} onChange={(e) => setEditingSearch({ ...editingSearch, maxPrice: Number(e.target.value) })}
                    className="w-full px-4 py-2 border rounded-lg outline-none" />
                </div>
                <div className="flex items-end pb-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={editingSearch.chargesIncluded} onChange={(e) => setEditingSearch({ ...editingSearch, chargesIncluded: e.target.checked })} />
                    <span className="text-sm">{t.chargesIncluded}</span>
                  </label>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">{t.minRooms}</label>
                  <input type="number" step="0.5" value={editingSearch.minRooms} onChange={(e) => setEditingSearch({ ...editingSearch, minRooms: Number(e.target.value) })}
                    className="w-full px-4 py-2 border rounded-lg outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">{t.minArea}</label>
                  <input type="number" value={editingSearch.minArea} onChange={(e) => setEditingSearch({ ...editingSearch, minArea: Number(e.target.value) })}
                    className="w-full px-4 py-2 border rounded-lg outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">{t.transport}</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={editingSearch.nearBus} onChange={(e) => setEditingSearch({ ...editingSearch, nearBus: e.target.checked })} />
                    <span className="text-sm">{t.busStation}</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={editingSearch.nearTrain} onChange={(e) => setEditingSearch({ ...editingSearch, nearTrain: e.target.checked })} />
                    <span className="text-sm">{t.trainStation}</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t.condition}</label>
                <select value={editingSearch.condition} onChange={(e) => setEditingSearch({ ...editingSearch, condition: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg outline-none">
                  <option value="any">{t.any}</option>
                  <option value="new">{t.new}</option>
                  <option value="renovated">{t.renovated}</option>
                  <option value="newOrRenovated">{t.newOrRenovated}</option>
                </select>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <label className="flex items-center gap-3">
                  <input type="checkbox" checked={editingSearch.priorityHlm} onChange={(e) => setEditingSearch({ ...editingSearch, priorityHlm: e.target.checked })} className="w-5 h-5" />
                  <div>
                    <span className="font-medium text-green-800">{t.priorityHLM}</span>
                    <p className="text-sm text-green-600">{t.hlmInfo}</p>
                  </div>
                </label>
              </div>
              <div className="flex gap-3">
                <button onClick={() => { setView('main'); setEditingSearch(null); }} className="flex-1 py-2 border rounded-lg hover:bg-slate-50">
                  {t.cancel}
                </button>
                <button onClick={handleSaveSearch} disabled={!editingSearch.name.trim() || loading} className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white py-2 rounded-lg">
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  {t.save}
                </button>
              </div>
            </div>
          </div>
        )}

        {view === 'results' && (
          <div className="space-y-4">
            <button onClick={() => setView('main')} className="flex items-center gap-2 hover:text-slate-800">
              <X className="w-4 h-4" />
              {t.back}
            </button>
            {currentSearch && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-3">
                <p className="text-sm font-medium text-blue-800">{t.filters}: {currentSearch.name}</p>
              </div>
            )}
            <h2 className="font-semibold">{t.results} ({results.length})</h2>
            {loading ? (
              <div className="bg-white rounded-xl shadow-sm border px-5 py-12 text-center">
                <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-3" />
                <p>{t.loading}</p>
              </div>
            ) : results.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm border px-5 py-12 text-center">
                <Home className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p>{t.noResults}</p>
              </div>
            ) : (
              <div className="space-y-4">
                {results.map(listing => (
                  <div key={listing.id} className="bg-white rounded-xl shadow-sm border p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold">{listing.title}</h3>
                        <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                          <MapPin className="w-3 h-3" />
                          {listing.address}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-blue-600">CHF {listing.price}</p>
                        <p className="text-xs text-slate-500">/{t.month}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      <span className="text-xs bg-slate-100 px-2 py-1 rounded-full">{listing.rooms} {t.rooms}</span>
                      <span className="text-xs bg-slate-100 px-2 py-1 rounded-full">{listing.area} m²</span>
                      {listing.is_hlm && <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">HLM</span>}
                      {(listing.near_train || listing.near_bus) && (
                        <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full flex items-center gap-1">
                          <Train className="w-3 h-3" />
                          {t.nearTransport}
                        </span>
                      )}
                    </div>
                    {listing.listing_url && (
                      <a href={listing.listing_url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-blue-600 hover:text-blue-800 font-medium">
                        {t.viewListing} →
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}