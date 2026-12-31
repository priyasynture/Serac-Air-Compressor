'use client';
import { useCallback, useEffect, useState } from 'react';
import {
  adminExportEnquiriesCsv,
  adminLogin,
  adminMe,
  adminUploadImage,
  apiRequest,
  getAdminToken,
  setAdminToken,
} from '../../utils/api';
import { Button } from '../Button/Button';
import './AdminPage.css';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'machines', label: 'Machines' },
  { id: 'spare-parts', label: 'Spare Parts' },
  { id: 'oils', label: 'Compressor Oils' },
  { id: 'brands', label: 'Brands' },
  { id: 'manufacturing', label: 'Manufacturing' },
  { id: 'hero', label: 'Hero & Stats' },
  { id: 'about', label: 'About & Why Us' },
  { id: 'accessories', label: 'Accessories' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'blogs', label: 'Blogs' },
  { id: 'industries', label: 'Industries' },
  { id: 'company', label: 'Company & Contact' },
  { id: 'seo', label: 'SEO per Page' },
  { id: 'enquiries', label: 'Enquiries' },
  { id: 'account', label: 'Account' },
];

const SEO_PAGES = [
  'home',
  'about',
  'products',
  'spare-parts',
  'industries',
  'clientele',
  'blogs',
  'gallery',
  'contact',
];

function ImageField({ label, value, onChange, onError }) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await adminUploadImage(file);
      onChange(res.url);
    } catch (err) {
      onError?.(err.message || 'Image upload failed.');
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  };

  return (
    <div className="adm-field">
      <label className="adm-label">{label}</label>
      <div className="adm-upload-row">
        {value && (
          <img src={value} alt={label} className="adm-thumb" loading="lazy" />
        )}
        <div className="adm-upload-controls">
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/uploads/image.png"
            className="adm-input"
          />
          <label className="adm-file-btn">
            {uploading ? 'Uploading...' : 'Upload Image'}
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFile}
              disabled={uploading}
              hidden
            />
          </label>
        </div>
      </div>
    </div>
  );
}

/**
 * Clean, responsive CMS & Enquiry Admin Dashboard at /admin.
 */
export function AdminPage({ onNavigate, onSiteUpdated }) {
  const [authState, setAuthState] = useState('checking'); // checking | login | ready
  const [user, setUser] = useState(null);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [loginBusy, setLoginBusy] = useState(false);

  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ type: '', text: '' });

  const [overview, setOverview] = useState(null);
  const [machines, setMachines] = useState([]);
  const [spareParts, setSpareParts] = useState([]);
  const [oils, setOils] = useState([]);
  const [brands, setBrands] = useState([]);
  const [manufacturing, setManufacturing] = useState([]);
  const [settings, setSettings] = useState({});
  const [enquiries, setEnquiries] = useState([]);
  const [enqSearch, setEnqSearch] = useState('');
  const [enqStatus, setEnqStatus] = useState('');
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });

  // Modal editor state for list resources
  const [editor, setEditor] = useState(null); // { resource, item, isNew }
  const [saving, setSaving] = useState(false);

  const notify = useCallback((type, text) => {
    setToast({ type, text });
    if (text) {
      window.setTimeout(() => {
        setToast((prev) => (prev.text === text ? { type: '', text: '' } : prev));
      }, 4000);
    }
  }, []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [ov, ma, sp, oi, br, mf, st, en] = await Promise.all([
        apiRequest('/api/admin/overview', { auth: true }),
        apiRequest('/api/admin/machines', { auth: true }),
        apiRequest('/api/admin/spare-parts', { auth: true }),
        apiRequest('/api/admin/oils', { auth: true }),
        apiRequest('/api/admin/brands', { auth: true }),
        apiRequest('/api/admin/manufacturing', { auth: true }),
        apiRequest('/api/admin/settings', { auth: true }),
        apiRequest('/api/admin/enquiries', { auth: true }),
      ]);
      setOverview(ov);
      setMachines(ma);
      setSpareParts(sp);
      setOils(oi);
      setBrands(br);
      setManufacturing(mf);
      setSettings(st || {});
      setEnquiries(en);
    } catch (err) {
      if (err.status === 401) {
        setAdminToken('');
        setAuthState('login');
      } else {
        notify('error', err.message || 'Failed to load admin data.');
      }
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      setAuthState('login');
      return;
    }
    adminMe()
      .then((res) => {
        setUser(res.user);
        setAuthState('ready');
      })
      .catch(() => {
        setAdminToken('');
        setAuthState('login');
      });
  }, []);

  useEffect(() => {
    if (authState === 'ready') {
      loadAll();
    }
  }, [authState, loadAll]);

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoginBusy(true);
    setLoginError('');
    try {
      const res = await adminLogin(loginForm.email, loginForm.password);
      setAdminToken(res.token);
      setUser(res.user);
      setAuthState('ready');
    } catch (err) {
      setLoginError(err.message || 'Login failed.');
    } finally {
      setLoginBusy(false);
    }
  };

  const handleLogout = () => {
    setAdminToken('');
    setUser(null);
    setAuthState('login');
    setLoginForm({ email: '', password: '' });
  };

  const refreshPublic = () => {
    onSiteUpdated?.();
  };

  const saveEditor = async (event) => {
    event.preventDefault();
    if (!editor) return;
    setSaving(true);
    try {
      const { resource, item, isNew } = editor;
      const path = isNew ? `/api/admin/${resource}` : `/api/admin/${resource}/${item.id}`;
      const method = isNew ? 'POST' : 'PUT';
      await apiRequest(path, { method, body: item, auth: true });
      setEditor(null);
      await loadAll();
      refreshPublic();
      notify('success', isNew ? 'Item added successfully.' : 'Changes saved.');
    } catch (err) {
      notify('error', err.message || 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  const deleteItem = async (resource, id, label) => {
    if (!window.confirm(`Delete "${label}"?`)) return;
    try {
      await apiRequest(`/api/admin/${resource}/${id}`, { method: 'DELETE', auth: true });
      await loadAll();
      refreshPublic();
      notify('success', 'Item deleted.');
    } catch (err) {
      notify('error', err.message || 'Delete failed.');
    }
  };

  const toggleVisible = async (resource, item) => {
    try {
      await apiRequest(`/api/admin/${resource}/${item.id}`, {
        method: 'PUT',
        body: { visible: !item.visible },
        auth: true,
      });
      await loadAll();
      refreshPublic();
    } catch (err) {
      notify('error', err.message || 'Update failed.');
    }
  };

  const moveItem = async (resource, list, idx, dir) => {
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= list.length) return;
    const copy = [...list];
    const [moved] = copy.splice(idx, 1);
    copy.splice(targetIdx, 0, moved);
    try {
      await apiRequest(`/api/admin/${resource}/reorder`, {
        method: 'PATCH',
        body: { ids: copy.map((i) => i.id) },
        auth: true,
      });
      await loadAll();
      refreshPublic();
    } catch (err) {
      notify('error', err.message || 'Reorder failed.');
    }
  };

  const saveSettings = async (key, value) => {
    setSaving(true);
    try {
      await apiRequest(`/api/admin/settings/${key}`, {
        method: 'PUT',
        body: value,
        auth: true,
      });
      await loadAll();
      refreshPublic();
      notify('success', `Saved ${key} settings.`);
    } catch (err) {
      notify('error', err.message || 'Failed to save settings.');
    } finally {
      setSaving(false);
    }
  };

  const updateEnquiryStatus = async (id, status) => {
    try {
      await apiRequest(`/api/admin/enquiries/${id}`, {
        method: 'PATCH',
        body: { status },
        auth: true,
      });
      await loadAll();
      notify('success', `Status updated to ${status}.`);
    } catch (err) {
      notify('error', err.message || 'Failed to update status.');
    }
  };

  const deleteEnquiry = async (id) => {
    if (!window.confirm('Delete this enquiry?')) return;
    try {
      await apiRequest(`/api/admin/enquiries/${id}`, { method: 'DELETE', auth: true });
      await loadAll();
      notify('success', 'Enquiry deleted.');
    } catch (err) {
      notify('error', err.message || 'Failed to delete enquiry.');
    }
  };

  const fetchFilteredEnquiries = async (qVal, statusVal) => {
    try {
      const qs = new URLSearchParams();
      if (qVal.trim()) qs.set('q', qVal.trim());
      if (statusVal) qs.set('status', statusVal);
      const rows = await apiRequest(`/api/admin/enquiries?${qs.toString()}`, { auth: true });
      setEnquiries(rows);
    } catch (err) {
      notify('error', err.message || 'Failed to filter enquiries.');
    }
  };

  if (authState === 'checking') {
    return (
      <section className="adm-shell">
        <div className="adm-state">Checking admin session...</div>
      </section>
    );
  }

  if (authState === 'login') {
    return (
      <section className="adm-login-wrap" aria-labelledby="admin-login-title">
        <form className="adm-login-card" onSubmit={handleLogin}>
          <h1 id="admin-login-title" className="adm-login-title">
            SERAC Admin Login
          </h1>
          <p className="adm-login-sub">
            Sign in to manage machines, spare parts, oils, brands, SEO, and enquiries.
          </p>

          {loginError && (
            <div className="adm-alert adm-alert--error" role="alert">
              {loginError}
            </div>
          )}

          <div className="adm-field">
            <label htmlFor="adm-email" className="adm-label">Email</label>
            <input
              id="adm-email"
              type="email"
              required
              autoComplete="username"
              value={loginForm.email}
              onChange={(e) => setLoginForm((p) => ({ ...p, email: e.target.value }))}
              placeholder="admin@seracairindia.com"
              className="adm-input"
            />
          </div>

          <div className="adm-field">
            <label htmlFor="adm-password" className="adm-label">Password</label>
            <input
              id="adm-password"
              type="password"
              required
              autoComplete="current-password"
              value={loginForm.password}
              onChange={(e) => setLoginForm((p) => ({ ...p, password: e.target.value }))}
              placeholder="Enter password"
              className="adm-input"
            />
          </div>

          <div className="adm-login-actions">
            <Button type="submit" variant="primary" disabled={loginBusy}>
              {loginBusy ? 'Signing In...' : 'Sign In'}
            </Button>
            <Button
              href="/"
              variant="secondary"
              onClick={(event) => onNavigate(event, '/')}
            >
              Back to Site
            </Button>
          </div>
        </form>
      </section>
    );
  }

  const openNew = (resource) => {
    const defaults = {
      machines: {
        code: '',
        categoryId: 'screw-compressors',
        categoryLabel: 'Screw Air Compressor',
        title: '',
        description: '',
        image: '',
        imageAlt: '',
        specs: [{ label: 'Power', value: '' }],
        levels: [{ id: 'lvl-specs', label: 'Technical Specs', isSpecTab: true }],
        enquiryProduct: '',
        detailsHref: '/products',
        visible: true,
      },
      'spare-parts': {
        name: '',
        category: 'Spare Parts',
        brand: '',
        partNumber: '',
        description: '',
        image: '',
        visible: true,
      },
      oils: {
        tabLabel: '',
        name: '',
        subtitle: '',
        partNo: '',
        packSize: '',
        mrp: '',
        workingLife: '',
        warning: '',
        image: '',
        labelImage: '',
        features: [],
        enquiryProduct: '',
        visible: true,
      },
      brands: { name: '', logo: '', visible: true },
      manufacturing: { caption: '', tag: 'Production', image: '', alt: '', visible: true },
    };
    setEditor({ resource, item: defaults[resource], isNew: true });
  };

  return (
    <section className="adm-shell" aria-label="SERAC Admin Dashboard">
      <aside className="adm-sidebar">
        <div className="adm-sidebar__brand">
          <strong>SERAC Admin</strong>
          <span>{user?.email}</span>
        </div>

        <nav className="adm-nav" aria-label="Admin sections">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`adm-nav__btn ${activeTab === tab.id ? 'adm-nav__btn--active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
              {tab.id === 'enquiries' && overview?.newEnquiries > 0 && (
                <span className="adm-badge">{overview.newEnquiries}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="adm-sidebar__footer">
          <Button href="/" variant="secondary" size="sm" onClick={(e) => onNavigate(e, '/')}>
            View Site
          </Button>
          <Button variant="secondary" size="sm" onClick={handleLogout}>
            Sign Out
          </Button>
        </div>
      </aside>

      <div className="adm-main">
        {toast.text && (
          <div className={`adm-alert adm-alert--${toast.type || 'success'}`} role="status">
            {toast.text}
          </div>
        )}

        {loading && !overview && <div className="adm-state">Loading dashboard...</div>}

        {activeTab === 'overview' && overview && (
          <div>
            <h1 className="adm-heading">Dashboard Overview</h1>
            <div className="adm-stat-grid">
              <div className="adm-stat-card"><span>Machines</span><strong>{overview.machines}</strong></div>
              <div className="adm-stat-card"><span>Spare Parts</span><strong>{overview.spareParts}</strong></div>
              <div className="adm-stat-card"><span>Compressor Oils</span><strong>{overview.oils}</strong></div>
              <div className="adm-stat-card"><span>Brands</span><strong>{overview.brands}</strong></div>
              <div className="adm-stat-card"><span>Manufacturing</span><strong>{overview.manufacturing}</strong></div>
              <div className="adm-stat-card"><span>Total Enquiries</span><strong>{overview.enquiries}</strong></div>
              <div className="adm-stat-card adm-stat-card--accent"><span>New Enquiries</span><strong>{overview.newEnquiries}</strong></div>
            </div>
          </div>
        )}

        {(activeTab === 'machines' ||
          activeTab === 'spare-parts' ||
          activeTab === 'oils' ||
          activeTab === 'brands' ||
          activeTab === 'manufacturing') && (() => {
          const map = {
            machines: { title: 'Machines', list: machines, nameKey: 'title', imgKey: 'image' },
            'spare-parts': { title: 'Spare Parts', list: spareParts, nameKey: 'name', imgKey: 'image' },
            oils: { title: 'Compressor Oils', list: oils, nameKey: 'name', imgKey: 'image' },
            brands: { title: 'Brands (Parts Available For)', list: brands, nameKey: 'name', imgKey: 'logo' },
            manufacturing: { title: 'Manufacturing Photos', list: manufacturing, nameKey: 'caption', imgKey: 'image' },
          };
          const cfg = map[activeTab];
          return (
            <div>
              <div className="adm-topbar">
                <h1 className="adm-heading">{cfg.title}</h1>
                <Button variant="primary" size="sm" onClick={() => openNew(activeTab)}>
                  Add New
                </Button>
              </div>

              {cfg.list.length === 0 ? (
                <div className="adm-state">No items yet. Click &ldquo;Add New&rdquo; to create one.</div>
              ) : (
                <ul className="adm-list">
                  {cfg.list.map((item, idx) => (
                    <li key={item.id} className={`adm-row ${!item.visible ? 'adm-row--hidden' : ''}`}>
                      <div className="adm-row__left">
                        {item[cfg.imgKey] && (
                          <img src={item[cfg.imgKey]} alt={item[cfg.nameKey]} className="adm-row__img" loading="lazy" />
                        )}
                        <div>
                          <strong className="adm-row__title">{item[cfg.nameKey]}</strong>
                          <div className="adm-row__meta">
                            {activeTab === 'spare-parts' && <span>{[item.category, item.brand, item.partNumber].filter(Boolean).join(' · ')}</span>}
                            {activeTab === 'oils' && <span>{[item.packSize, item.partNo, item.mrp].filter(Boolean).join(' · ')}</span>}
                            {activeTab === 'manufacturing' && <span>{item.tag}</span>}
                            {activeTab === 'machines' && <span>{item.categoryLabel}</span>}
                            {!item.visible && <span className="adm-pill-muted">Hidden</span>}
                          </div>
                        </div>
                      </div>

                      <div className="adm-row__actions">
                        <button type="button" className="adm-mini-btn" disabled={idx === 0} onClick={() => moveItem(activeTab, cfg.list, idx, -1)} aria-label="Move up">Up</button>
                        <button type="button" className="adm-mini-btn" disabled={idx === cfg.list.length - 1} onClick={() => moveItem(activeTab, cfg.list, idx, 1)} aria-label="Move down">Down</button>
                        <button type="button" className="adm-mini-btn" onClick={() => toggleVisible(activeTab, item)}>
                          {item.visible ? 'Hide' : 'Show'}
                        </button>
                        <button type="button" className="adm-mini-btn adm-mini-btn--primary" onClick={() => setEditor({ resource: activeTab, item: structuredClone(item), isNew: false })}>
                          Edit
                        </button>
                        <button type="button" className="adm-mini-btn adm-mini-btn--danger" onClick={() => deleteItem(activeTab, item.id, item[cfg.nameKey])}>
                          Delete
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })()}

        {activeTab === 'hero' && (
          <div className="adm-stack">
            <h1 className="adm-heading">Hero Content &amp; Stats</h1>
            <div className="adm-card">
              <h2 className="adm-subhead">Hero Banner</h2>
              <div className="adm-grid-2">
                <div className="adm-field">
                  <label className="adm-label">Eyebrow</label>
                  <input className="adm-input" value={settings.hero?.eyebrow || ''} onChange={(e) => setSettings((p) => ({ ...p, hero: { ...p.hero, eyebrow: e.target.value } }))} />
                </div>
                <div className="adm-field">
                  <label className="adm-label">Tagline Highlight</label>
                  <input className="adm-input" value={settings.hero?.taglineHighlight || ''} onChange={(e) => setSettings((p) => ({ ...p, hero: { ...p.hero, taglineHighlight: e.target.value } }))} />
                </div>
                <div className="adm-field">
                  <label className="adm-label">Headline Line 1</label>
                  <input className="adm-input" value={settings.hero?.headlineLine1 || ''} onChange={(e) => setSettings((p) => ({ ...p, hero: { ...p.hero, headlineLine1: e.target.value } }))} />
                </div>
                <div className="adm-field">
                  <label className="adm-label">Headline Line 2 (Accent)</label>
                  <input className="adm-input" value={settings.hero?.headlineLine2 || ''} onChange={(e) => setSettings((p) => ({ ...p, hero: { ...p.hero, headlineLine2: e.target.value } }))} />
                </div>
              </div>
              <div className="adm-field">
                <label className="adm-label">Subtext</label>
                <textarea className="adm-input" rows={3} value={settings.hero?.subtext || ''} onChange={(e) => setSettings((p) => ({ ...p, hero: { ...p.hero, subtext: e.target.value } }))} />
              </div>
              <div className="adm-grid-2">
                <div className="adm-field">
                  <label className="adm-label">Primary Button Label</label>
                  <input className="adm-input" value={settings.hero?.primaryCtaLabel || ''} onChange={(e) => setSettings((p) => ({ ...p, hero: { ...p.hero, primaryCtaLabel: e.target.value } }))} />
                </div>
                <div className="adm-field">
                  <label className="adm-label">Secondary Button Label</label>
                  <input className="adm-input" value={settings.hero?.secondaryCtaLabel || ''} onChange={(e) => setSettings((p) => ({ ...p, hero: { ...p.hero, secondaryCtaLabel: e.target.value } }))} />
                </div>
              </div>
              <ImageField
                label="Hero Machine Image"
                value={settings.hero?.foregroundImage || ''}
                onChange={(url) => setSettings((p) => ({ ...p, hero: { ...p.hero, foregroundImage: url } }))}
                onError={(msg) => notify('error', msg)}
              />
              <Button variant="primary" size="sm" disabled={saving} onClick={() => saveSettings('hero', settings.hero)}>
                {saving ? 'Saving...' : 'Save Hero'}
              </Button>
            </div>

            <div className="adm-card">
              <h2 className="adm-subhead">Stats Strip</h2>
              {(settings.stats || []).map((st, idx) => (
                <div key={st.id || idx} className="adm-grid-4">
                  <input className="adm-input" type="number" value={st.target} onChange={(e) => {
                    const next = [...(settings.stats || [])];
                    next[idx] = { ...st, target: Number(e.target.value) };
                    setSettings((p) => ({ ...p, stats: next }));
                  }} placeholder="Target" />
                  <input className="adm-input" value={st.prefix || ''} onChange={(e) => {
                    const next = [...(settings.stats || [])];
                    next[idx] = { ...st, prefix: e.target.value };
                    setSettings((p) => ({ ...p, stats: next }));
                  }} placeholder="Prefix" />
                  <input className="adm-input" value={st.suffix || ''} onChange={(e) => {
                    const next = [...(settings.stats || [])];
                    next[idx] = { ...st, suffix: e.target.value };
                    setSettings((p) => ({ ...p, stats: next }));
                  }} placeholder="Suffix" />
                  <input className="adm-input" value={st.label || ''} onChange={(e) => {
                    const next = [...(settings.stats || [])];
                    next[idx] = { ...st, label: e.target.value };
                    setSettings((p) => ({ ...p, stats: next }));
                  }} placeholder="Label" />
                </div>
              ))}
              <Button variant="primary" size="sm" disabled={saving} onClick={() => saveSettings('stats', settings.stats)}>
                {saving ? 'Saving...' : 'Save Stats'}
              </Button>
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="adm-stack">
            <h1 className="adm-heading">About &amp; Why Choose Us</h1>
            <div className="adm-card">
              <h2 className="adm-subhead">About Section</h2>
              <div className="adm-grid-2">
                <div className="adm-field">
                  <label className="adm-label">Eyebrow</label>
                  <input className="adm-input" value={settings.about?.eyebrow || ''} onChange={(e) => setSettings((p) => ({ ...p, about: { ...(p.about || {}), eyebrow: e.target.value } }))} />
                </div>
                <div className="adm-field">
                  <label className="adm-label">Heading</label>
                  <input className="adm-input" value={settings.about?.heading || ''} onChange={(e) => setSettings((p) => ({ ...p, about: { ...(p.about || {}), heading: e.target.value } }))} />
                </div>
              </div>
              <div className="adm-field">
                <label className="adm-label">Description</label>
                <textarea className="adm-input" rows={3} value={settings.about?.description || ''} onChange={(e) => setSettings((p) => ({ ...p, about: { ...(p.about || {}), description: e.target.value } }))} />
              </div>
              <div className="adm-field">
                <label className="adm-label">Highlights (one per line)</label>
                <textarea
                  className="adm-input"
                  rows={4}
                  value={(settings.about?.highlights || []).join('\n')}
                  onChange={(e) => setSettings((p) => ({ ...p, about: { ...(p.about || {}), highlights: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean) } }))}
                />
              </div>
              <Button variant="primary" size="sm" disabled={saving} onClick={() => saveSettings('about', settings.about)}>
                {saving ? 'Saving...' : 'Save About'}
              </Button>
            </div>

            <div className="adm-card">
              <h2 className="adm-subhead">Why Choose Us</h2>
              <div className="adm-field">
                <label className="adm-label">Heading</label>
                <input className="adm-input" value={settings.whyChooseUs?.heading || ''} onChange={(e) => setSettings((p) => ({ ...p, whyChooseUs: { ...(p.whyChooseUs || {}), heading: e.target.value } }))} />
              </div>
              {(settings.whyChooseUs?.items || []).map((item, idx) => (
                <div key={item.id || idx} className="adm-grid-2">
                  <input className="adm-input" placeholder="Title" value={item.title || ''} onChange={(e) => {
                    const next = [...(settings.whyChooseUs?.items || [])];
                    next[idx] = { ...item, title: e.target.value };
                    setSettings((p) => ({ ...p, whyChooseUs: { ...(p.whyChooseUs || {}), items: next } }));
                  }} />
                  <input className="adm-input" placeholder="Description" value={item.description || ''} onChange={(e) => {
                    const next = [...(settings.whyChooseUs?.items || [])];
                    next[idx] = { ...item, description: e.target.value };
                    setSettings((p) => ({ ...p, whyChooseUs: { ...(p.whyChooseUs || {}), items: next } }));
                  }} />
                </div>
              ))}
              <div className="adm-inline-actions">
                <Button variant="secondary" size="sm" onClick={() => setSettings((p) => ({ ...p, whyChooseUs: { ...(p.whyChooseUs || {}), items: [...(p.whyChooseUs?.items || []), { id: `why-${Date.now()}`, title: '', description: '' }] } }))}>
                  Add Point
                </Button>
                <Button variant="primary" size="sm" disabled={saving} onClick={() => saveSettings('whyChooseUs', settings.whyChooseUs)}>
                  {saving ? 'Saving...' : 'Save Why Choose Us'}
                </Button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'accessories' && (
          <div className="adm-stack">
            <h1 className="adm-heading">Accessories</h1>
            <div className="adm-card">
              {(settings.accessories?.items || []).map((item, idx) => (
                <div key={item.id || idx} className="adm-card">
                  <div className="adm-grid-2">
                    <input className="adm-input" placeholder="Accessory Name" value={item.name || ''} onChange={(e) => {
                      const next = [...(settings.accessories?.items || [])];
                      next[idx] = { ...item, name: e.target.value };
                      setSettings((p) => ({ ...p, accessories: { ...(p.accessories || {}), items: next } }));
                    }} />
                    <button type="button" className="adm-mini-btn adm-mini-btn--danger" onClick={() => {
                      const next = (settings.accessories?.items || []).filter((_, i) => i !== idx);
                      setSettings((p) => ({ ...p, accessories: { ...(p.accessories || {}), items: next } }));
                    }}>
                      Remove
                    </button>
                  </div>
                  <ImageField label="Accessory Image" value={item.image || ''} onChange={(url) => {
                    const next = [...(settings.accessories?.items || [])];
                    next[idx] = { ...item, image: url };
                    setSettings((p) => ({ ...p, accessories: { ...(p.accessories || {}), items: next } }));
                  }} onError={(msg) => notify('error', msg)} />
                </div>
              ))}
              <div className="adm-inline-actions">
                <Button variant="secondary" size="sm" onClick={() => setSettings((p) => ({ ...p, accessories: { ...(p.accessories || {}), items: [...(p.accessories?.items || []), { id: `acc-${Date.now()}`, name: '', image: '' }] } }))}>
                  Add Accessory
                </Button>
                <Button variant="primary" size="sm" disabled={saving} onClick={() => saveSettings('accessories', settings.accessories)}>
                  {saving ? 'Saving...' : 'Save Accessories'}
                </Button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'faqs' && (
          <div className="adm-stack">
            <h1 className="adm-heading">FAQs</h1>
            <div className="adm-card">
              {(settings.faqs?.items || []).map((item, idx) => (
                <div key={item.id || idx} className="adm-card">
                  <input className="adm-input" placeholder="Question" value={item.question || ''} onChange={(e) => {
                    const next = [...(settings.faqs?.items || [])];
                    next[idx] = { ...item, question: e.target.value };
                    setSettings((p) => ({ ...p, faqs: { ...(p.faqs || {}), items: next } }));
                  }} />
                  <textarea className="adm-input" rows={2} placeholder="Answer" value={item.answer || ''} onChange={(e) => {
                    const next = [...(settings.faqs?.items || [])];
                    next[idx] = { ...item, answer: e.target.value };
                    setSettings((p) => ({ ...p, faqs: { ...(p.faqs || {}), items: next } }));
                  }} />
                  <div>
                    <button type="button" className="adm-mini-btn adm-mini-btn--danger" onClick={() => {
                      const next = (settings.faqs?.items || []).filter((_, i) => i !== idx);
                      setSettings((p) => ({ ...p, faqs: { ...(p.faqs || {}), items: next } }));
                    }}>
                      Remove FAQ
                    </button>
                  </div>
                </div>
              ))}
              <div className="adm-inline-actions">
                <Button variant="secondary" size="sm" onClick={() => setSettings((p) => ({ ...p, faqs: { ...(p.faqs || {}), items: [...(p.faqs?.items || []), { id: `faq-${Date.now()}`, question: '', answer: '' }] } }))}>
                  Add FAQ
                </Button>
                <Button variant="primary" size="sm" disabled={saving} onClick={() => saveSettings('faqs', settings.faqs)}>
                  {saving ? 'Saving...' : 'Save FAQs'}
                </Button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'blogs' && (
          <div className="adm-stack">
            <h1 className="adm-heading">Blogs &amp; Technical Guides</h1>
            <div className="adm-card">
              {(settings.blogs?.articles || []).map((art, idx) => (
                <div key={art.id || idx} className="adm-card">
                  <div className="adm-grid-2">
                    <input className="adm-input" placeholder="Title" value={art.title || ''} onChange={(e) => {
                      const next = [...(settings.blogs?.articles || [])];
                      next[idx] = { ...art, title: e.target.value };
                      setSettings((p) => ({ ...p, blogs: { ...(p.blogs || {}), articles: next } }));
                    }} />
                    <input className="adm-input" placeholder="Tag (e.g. Compressors)" value={art.tag || ''} onChange={(e) => {
                      const next = [...(settings.blogs?.articles || [])];
                      next[idx] = { ...art, tag: e.target.value };
                      setSettings((p) => ({ ...p, blogs: { ...(p.blogs || {}), articles: next } }));
                    }} />
                  </div>
                  <textarea className="adm-input" rows={2} placeholder="Short summary" value={art.summary || ''} onChange={(e) => {
                    const next = [...(settings.blogs?.articles || [])];
                    next[idx] = { ...art, summary: e.target.value };
                    setSettings((p) => ({ ...p, blogs: { ...(p.blogs || {}), articles: next } }));
                  }} />
                  <textarea className="adm-input" rows={3} placeholder="Article paragraphs (one per line)" value={art.body || ''} onChange={(e) => {
                    const next = [...(settings.blogs?.articles || [])];
                    next[idx] = { ...art, body: e.target.value };
                    setSettings((p) => ({ ...p, blogs: { ...(p.blogs || {}), articles: next } }));
                  }} />
                  <ImageField label="Cover Image (optional)" value={art.image || ''} onChange={(url) => {
                    const next = [...(settings.blogs?.articles || [])];
                    next[idx] = { ...art, image: url };
                    setSettings((p) => ({ ...p, blogs: { ...(p.blogs || {}), articles: next } }));
                  }} onError={(msg) => notify('error', msg)} />
                  <div>
                    <button type="button" className="adm-mini-btn adm-mini-btn--danger" onClick={() => {
                      const next = (settings.blogs?.articles || []).filter((_, i) => i !== idx);
                      setSettings((p) => ({ ...p, blogs: { ...(p.blogs || {}), articles: next } }));
                    }}>
                      Remove Article
                    </button>
                  </div>
                </div>
              ))}
              <div className="adm-inline-actions">
                <Button variant="secondary" size="sm" onClick={() => setSettings((p) => ({ ...p, blogs: { ...(p.blogs || {}), articles: [...(p.blogs?.articles || []), { id: `blog-${Date.now()}`, title: '', tag: 'Guide', categoryId: 'compressors', readTime: '3 min read', summary: '', body: '' }] } }))}>
                  Add Article
                </Button>
                <Button variant="primary" size="sm" disabled={saving} onClick={() => saveSettings('blogs', settings.blogs)}>
                  {saving ? 'Saving...' : 'Save Blogs'}
                </Button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'industries' && (
          <div className="adm-stack">
            <h1 className="adm-heading">Industries We Serve</h1>
            <div className="adm-card">
              <div className="adm-field">
                <label className="adm-label">Heading</label>
                <input className="adm-input" value={settings.industries?.heading || ''} onChange={(e) => setSettings((p) => ({ ...p, industries: { ...(p.industries || {}), heading: e.target.value } }))} />
              </div>
              <div className="adm-field">
                <label className="adm-label">Subheading</label>
                <input className="adm-input" value={settings.industries?.subheading || ''} onChange={(e) => setSettings((p) => ({ ...p, industries: { ...(p.industries || {}), subheading: e.target.value } }))} />
              </div>
              {(settings.industries?.items || []).map((item, idx) => (
                <div key={item.id || idx} className="adm-grid-2">
                  <input className="adm-input" placeholder="Industry Name" value={item.name || ''} onChange={(e) => {
                    const next = [...(settings.industries?.items || [])];
                    next[idx] = { ...item, name: e.target.value };
                    setSettings((p) => ({ ...p, industries: { ...(p.industries || {}), items: next } }));
                  }} />
                  <button type="button" className="adm-mini-btn adm-mini-btn--danger" onClick={() => {
                    const next = (settings.industries?.items || []).filter((_, i) => i !== idx);
                    setSettings((p) => ({ ...p, industries: { ...(p.industries || {}), items: next } }));
                  }}>
                    Remove
                  </button>
                </div>
              ))}
              <div className="adm-inline-actions">
                <Button variant="secondary" size="sm" onClick={() => setSettings((p) => ({ ...p, industries: { ...(p.industries || {}), items: [...(p.industries?.items || []), { id: `ind-${Date.now()}`, iconId: 'manufacturing', name: '' }] } }))}>
                  Add Industry
                </Button>
                <Button variant="primary" size="sm" disabled={saving} onClick={() => saveSettings('industries', settings.industries)}>
                  {saving ? 'Saving...' : 'Save Industries'}
                </Button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'account' && (
          <div className="adm-stack">
            <h1 className="adm-heading">Admin Account &amp; Password</h1>
            <div className="adm-card">
              <div className="adm-field">
                <label className="adm-label">Current Password</label>
                <input type="password" className="adm-input" value={pwForm.currentPassword} onChange={(e) => setPwForm((p) => ({ ...p, currentPassword: e.target.value }))} />
              </div>
              <div className="adm-field">
                <label className="adm-label">New Password (min 8 characters)</label>
                <input type="password" className="adm-input" value={pwForm.newPassword} onChange={(e) => setPwForm((p) => ({ ...p, newPassword: e.target.value }))} />
              </div>
              <Button variant="primary" size="sm" disabled={saving} onClick={async () => {
                setSaving(true);
                try {
                  await apiRequest('/api/auth/change-password', { method: 'POST', body: pwForm, auth: true });
                  setPwForm({ currentPassword: '', newPassword: '' });
                  notify('success', 'Password updated successfully.');
                } catch (err) {
                  notify('error', err.message || 'Failed to update password.');
                } finally {
                  setSaving(false);
                }
              }}>
                {saving ? 'Updating...' : 'Update Password'}
              </Button>
            </div>
          </div>
        )}

        {activeTab === 'company' && (
          <div className="adm-stack">
            <h1 className="adm-heading">Company, Contact, Footer &amp; Social</h1>
            <div className="adm-card">
              <h2 className="adm-subhead">Company Info</h2>
              <div className="adm-grid-2">
                <div className="adm-field">
                  <label className="adm-label">Company Name</label>
                  <input className="adm-input" value={settings.company?.name || ''} onChange={(e) => setSettings((p) => ({ ...p, company: { ...p.company, name: e.target.value } }))} />
                </div>
                <div className="adm-field">
                  <label className="adm-label">Tagline</label>
                  <input className="adm-input" value={settings.company?.shortTagline || ''} onChange={(e) => setSettings((p) => ({ ...p, company: { ...p.company, shortTagline: e.target.value } }))} />
                </div>
              </div>
              <div className="adm-field">
                <label className="adm-label">Company Intro</label>
                <textarea className="adm-input" rows={3} value={settings.company?.intro || ''} onChange={(e) => setSettings((p) => ({ ...p, company: { ...p.company, intro: e.target.value } }))} />
              </div>
              <Button variant="primary" size="sm" disabled={saving} onClick={() => saveSettings('company', settings.company)}>
                Save Company Info
              </Button>
            </div>

            <div className="adm-card">
              <h2 className="adm-subhead">Contact Details</h2>
              <div className="adm-field">
                <label className="adm-label">Address</label>
                <textarea className="adm-input" rows={2} value={settings.contact?.address || ''} onChange={(e) => setSettings((p) => ({ ...p, contact: { ...p.contact, address: e.target.value } }))} />
              </div>
              <div className="adm-grid-2">
                <div className="adm-field">
                  <label className="adm-label">Email</label>
                  <input className="adm-input" value={settings.contact?.email || ''} onChange={(e) => setSettings((p) => ({ ...p, contact: { ...p.contact, email: e.target.value } }))} />
                </div>
                <div className="adm-field">
                  <label className="adm-label">WhatsApp Number (digits only, e.g. 919222214555)</label>
                  <input className="adm-input" value={settings.contact?.whatsappNumber || ''} onChange={(e) => setSettings((p) => ({ ...p, contact: { ...p.contact, whatsappNumber: e.target.value } }))} />
                </div>
              </div>
              <div className="adm-field">
                <label className="adm-label">Phone Numbers (comma-separated)</label>
                <input
                  className="adm-input"
                  value={(settings.contact?.phones || []).map((ph) => ph.display).join(', ')}
                  onChange={(e) => {
                    const phones = e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean)
                      .map((display) => ({
                        display,
                        href: `tel:+91${display.replace(/\D/g, '')}`,
                      }));
                    setSettings((p) => ({ ...p, contact: { ...p.contact, phones } }));
                  }}
                />
              </div>
              <Button variant="primary" size="sm" disabled={saving} onClick={() => saveSettings('contact', settings.contact)}>
                Save Contact
              </Button>
            </div>

            <div className="adm-card">
              <h2 className="adm-subhead">Footer &amp; Social Links</h2>
              <div className="adm-field">
                <label className="adm-label">Footer About Text</label>
                <textarea className="adm-input" rows={2} value={settings.footer?.about || ''} onChange={(e) => setSettings((p) => ({ ...p, footer: { ...p.footer, about: e.target.value } }))} />
              </div>
              <div className="adm-grid-2">
                {['facebook', 'instagram', 'linkedin', 'youtube'].map((net) => (
                  <div key={net} className="adm-field">
                    <label className="adm-label">{net.toUpperCase()} URL</label>
                    <input className="adm-input" value={settings.social?.[net] || ''} onChange={(e) => setSettings((p) => ({ ...p, social: { ...p.social, [net]: e.target.value } }))} placeholder="https://..." />
                  </div>
                ))}
              </div>
              <div className="adm-inline-actions">
                <Button variant="primary" size="sm" disabled={saving} onClick={() => saveSettings('footer', settings.footer)}>
                  Save Footer
                </Button>
                <Button variant="secondary" size="sm" disabled={saving} onClick={() => saveSettings('social', settings.social)}>
                  Save Social Links
                </Button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'seo' && (
          <div className="adm-stack">
            <h1 className="adm-heading">SEO Metadata per Page</h1>
            <div className="adm-card">
              {SEO_PAGES.map((pageKey) => (
                <div key={pageKey} className="adm-seo-row">
                  <strong className="adm-seo-key">{pageKey}</strong>
                  <input
                    className="adm-input"
                    placeholder="Page Title"
                    value={settings.seo?.[pageKey]?.title || ''}
                    onChange={(e) =>
                      setSettings((p) => ({
                        ...p,
                        seo: {
                          ...p.seo,
                          [pageKey]: { ...(p.seo?.[pageKey] || {}), title: e.target.value },
                        },
                      }))
                    }
                  />
                  <input
                    className="adm-input"
                    placeholder="Meta Description"
                    value={settings.seo?.[pageKey]?.description || ''}
                    onChange={(e) =>
                      setSettings((p) => ({
                        ...p,
                        seo: {
                          ...p.seo,
                          [pageKey]: { ...(p.seo?.[pageKey] || {}), description: e.target.value },
                        },
                      }))
                    }
                  />
                </div>
              ))}
              <Button variant="primary" size="sm" disabled={saving} onClick={() => saveSettings('seo', settings.seo)}>
                {saving ? 'Saving...' : 'Save SEO Settings'}
              </Button>
            </div>
          </div>
        )}

        {activeTab === 'enquiries' && (
          <div>
            <div className="adm-topbar">
              <h1 className="adm-heading">Enquiries</h1>
              <div className="adm-inline-actions">
                <input
                  type="search"
                  className="adm-input"
                  placeholder="Search name, email, product..."
                  value={enqSearch}
                  onChange={(e) => {
                    setEnqSearch(e.target.value);
                    fetchFilteredEnquiries(e.target.value, enqStatus);
                  }}
                />
                <select
                  className="adm-input"
                  value={enqStatus}
                  onChange={(e) => {
                    setEnqStatus(e.target.value);
                    fetchFilteredEnquiries(enqSearch, e.target.value);
                  }}
                >
                  <option value="">All Statuses</option>
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Closed">Closed</option>
                </select>
                <Button variant="primary" size="sm" onClick={() => adminExportEnquiriesCsv().catch((err) => notify('error', err.message))}>
                  Export CSV
                </Button>
              </div>
            </div>

            {enquiries.length === 0 ? (
              <div className="adm-state">No enquiries found.</div>
            ) : (
              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Customer</th>
                      <th>Product</th>
                      <th>Message</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enquiries.map((enq) => (
                      <tr key={enq.id}>
                        <td>{enq.created_at}</td>
                        <td>
                          <strong>{enq.name}</strong>
                          <div>{enq.phone}</div>
                          <div>{enq.email}</div>
                        </td>
                        <td>{enq.product}</td>
                        <td>{enq.message}</td>
                        <td>
                          <select
                            className="adm-input adm-input--sm"
                            value={enq.status}
                            onChange={(e) => updateEnquiryStatus(enq.id, e.target.value)}
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Closed">Closed</option>
                          </select>
                        </td>
                        <td>
                          <button type="button" className="adm-mini-btn adm-mini-btn--danger" onClick={() => deleteEnquiry(enq.id)}>
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {editor && (
        <div className="adm-modal-backdrop" role="dialog" aria-modal="true" aria-label="Edit item">
          <form className="adm-modal" onSubmit={saveEditor}>
            <h2 className="adm-subhead">
              {editor.isNew ? 'Add' : 'Edit'} {editor.resource}
            </h2>

            {editor.resource === 'machines' && (
              <>
                <div className="adm-grid-2">
                  <div className="adm-field">
                    <label className="adm-label">Model Code</label>
                    <input className="adm-input" value={editor.item.code || ''} onChange={(e) => setEditor((p) => ({ ...p, item: { ...p.item, code: e.target.value } }))} />
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">Model Title</label>
                    <input className="adm-input" required value={editor.item.title || ''} onChange={(e) => setEditor((p) => ({ ...p, item: { ...p.item, title: e.target.value } }))} />
                  </div>
                </div>
                <div className="adm-field">
                  <label className="adm-label">Description</label>
                  <textarea className="adm-input" rows={2} value={editor.item.description || ''} onChange={(e) => setEditor((p) => ({ ...p, item: { ...p.item, description: e.target.value } }))} />
                </div>
                <ImageField label="Machine Image (PNG/WEBP/JPG)" value={editor.item.image || ''} onChange={(url) => setEditor((p) => ({ ...p, item: { ...p.item, image: url } }))} onError={(msg) => notify('error', msg)} />
                <div className="adm-field">
                  <label className="adm-label">Technical Specs (one per line: Label: Value)</label>
                  <textarea
                    className="adm-input"
                    rows={5}
                    value={(editor.item.specs || []).map((s) => `${s.label}: ${s.value}`).join('\n')}
                    onChange={(e) => {
                      const specs = e.target.value
                        .split('\n')
                        .map((line) => line.trim())
                        .filter(Boolean)
                        .map((line) => {
                          const idx = line.indexOf(':');
                          return idx > -1
                            ? { label: line.slice(0, idx).trim(), value: line.slice(idx + 1).trim() }
                            : { label: line, value: '' };
                        });
                      setEditor((p) => ({ ...p, item: { ...p.item, specs } }));
                    }}
                  />
                </div>
              </>
            )}

            {editor.resource === 'spare-parts' && (
              <>
                <div className="adm-grid-2">
                  <div className="adm-field">
                    <label className="adm-label">Part Name</label>
                    <input className="adm-input" required value={editor.item.name || ''} onChange={(e) => setEditor((p) => ({ ...p, item: { ...p.item, name: e.target.value } }))} />
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">Category</label>
                    <input className="adm-input" value={editor.item.category || ''} onChange={(e) => setEditor((p) => ({ ...p, item: { ...p.item, category: e.target.value } }))} />
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">Brand</label>
                    <input className="adm-input" value={editor.item.brand || ''} onChange={(e) => setEditor((p) => ({ ...p, item: { ...p.item, brand: e.target.value } }))} />
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">Part Number</label>
                    <input className="adm-input" value={editor.item.partNumber || ''} onChange={(e) => setEditor((p) => ({ ...p, item: { ...p.item, partNumber: e.target.value } }))} />
                  </div>
                </div>
                <div className="adm-field">
                  <label className="adm-label">Description</label>
                  <textarea className="adm-input" rows={2} value={editor.item.description || ''} onChange={(e) => setEditor((p) => ({ ...p, item: { ...p.item, description: e.target.value } }))} />
                </div>
                <ImageField label="Part Image" value={editor.item.image || ''} onChange={(url) => setEditor((p) => ({ ...p, item: { ...p.item, image: url } }))} onError={(msg) => notify('error', msg)} />
              </>
            )}

            {editor.resource === 'oils' && (
              <>
                <div className="adm-grid-2">
                  <div className="adm-field">
                    <label className="adm-label">Name</label>
                    <input className="adm-input" required value={editor.item.name || ''} onChange={(e) => setEditor((p) => ({ ...p, item: { ...p.item, name: e.target.value } }))} />
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">Tab Label</label>
                    <input className="adm-input" value={editor.item.tabLabel || ''} onChange={(e) => setEditor((p) => ({ ...p, item: { ...p.item, tabLabel: e.target.value } }))} />
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">Part No.</label>
                    <input className="adm-input" value={editor.item.partNo || ''} onChange={(e) => setEditor((p) => ({ ...p, item: { ...p.item, partNo: e.target.value } }))} />
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">Pack Size</label>
                    <input className="adm-input" value={editor.item.packSize || ''} onChange={(e) => setEditor((p) => ({ ...p, item: { ...p.item, packSize: e.target.value } }))} />
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">MRP</label>
                    <input className="adm-input" value={editor.item.mrp || ''} onChange={(e) => setEditor((p) => ({ ...p, item: { ...p.item, mrp: e.target.value } }))} />
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">Working Life</label>
                    <input className="adm-input" value={editor.item.workingLife || ''} onChange={(e) => setEditor((p) => ({ ...p, item: { ...p.item, workingLife: e.target.value } }))} />
                  </div>
                </div>
                <div className="adm-field">
                  <label className="adm-label">Warning / Note</label>
                  <input className="adm-input" value={editor.item.warning || ''} onChange={(e) => setEditor((p) => ({ ...p, item: { ...p.item, warning: e.target.value } }))} />
                </div>
                <div className="adm-field">
                  <label className="adm-label">Features (one per line)</label>
                  <textarea className="adm-input" rows={4} value={(editor.item.features || []).join('\n')} onChange={(e) => setEditor((p) => ({ ...p, item: { ...p.item, features: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean) } }))} />
                </div>
                <ImageField label="Product Photo" value={editor.item.image || ''} onChange={(url) => setEditor((p) => ({ ...p, item: { ...p.item, image: url } }))} onError={(msg) => notify('error', msg)} />
                <ImageField label="Label Photo (optional)" value={editor.item.labelImage || ''} onChange={(url) => setEditor((p) => ({ ...p, item: { ...p.item, labelImage: url } }))} onError={(msg) => notify('error', msg)} />
              </>
            )}

            {editor.resource === 'brands' && (
              <>
                <div className="adm-field">
                  <label className="adm-label">Brand Name</label>
                  <input className="adm-input" required value={editor.item.name || ''} onChange={(e) => setEditor((p) => ({ ...p, item: { ...p.item, name: e.target.value } }))} />
                </div>
                <ImageField label="Brand Logo" value={editor.item.logo || ''} onChange={(url) => setEditor((p) => ({ ...p, item: { ...p.item, logo: url } }))} onError={(msg) => notify('error', msg)} />
              </>
            )}

            {editor.resource === 'manufacturing' && (
              <>
                <div className="adm-grid-2">
                  <div className="adm-field">
                    <label className="adm-label">Caption</label>
                    <input className="adm-input" required value={editor.item.caption || ''} onChange={(e) => setEditor((p) => ({ ...p, item: { ...p.item, caption: e.target.value } }))} />
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">Tag</label>
                    <input className="adm-input" value={editor.item.tag || ''} onChange={(e) => setEditor((p) => ({ ...p, item: { ...p.item, tag: e.target.value } }))} />
                  </div>
                </div>
                <ImageField label="Factory Photo" value={editor.item.image || ''} onChange={(url) => setEditor((p) => ({ ...p, item: { ...p.item, image: url } }))} onError={(msg) => notify('error', msg)} />
              </>
            )}

            <div className="adm-modal__actions">
              <Button type="submit" variant="primary" size="sm" disabled={saving}>
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
              <Button type="button" variant="secondary" size="sm" onClick={() => setEditor(null)}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
