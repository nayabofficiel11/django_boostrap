import { useState, useEffect } from "react";
import { getArticles, createArticle, updateArticle, deleteArticle } from "./api/articles";
import { login as apiLogin } from "./api/auth";

// ─── Icons ───────────────────────────────────────────────────────────────────

function DashboardIcon() {
  return (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}
function ArticlesIcon() {
  return (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="16" y2="17" />
    </svg>
  );
}
function NewArticleIcon() {
  return (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="12" y1="18" x2="12" y2="12" />
      <line x1="9" y1="15" x2="15" y2="15" />
    </svg>
  );
}
function CategoriesIcon() {
  return (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  );
}
function SettingsIcon() {
  return (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}
function EditIcon() {
  return (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}
function DeleteIcon() {
  return (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  );
}
function UserIcon() {
  return (
    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

// ─── Nav config ──────────────────────────────────────────────────────────────

const navItems = [
  { label: "Dashboard", icon: <DashboardIcon />, hasArrow: true },
  { label: "Articles", icon: <ArticlesIcon />, active: true },
  { label: "New Article", icon: <NewArticleIcon /> },
  { label: "Categories", icon: <CategoriesIcon /> },
  { label: "Settings", icon: <SettingsIcon /> },
];

// ─── Modal ───────────────────────────────────────────────────────────────────

function ArticleModal({ article, onSave, onClose }) {
  const [titre, setTitre] = useState(article?.titre || "");
  const [auteur, setAuteur] = useState(article?.auteur || "Admin User");
  const [contenu, setContenu] = useState(article?.contenu || "");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!titre.trim()) errs.titre = "Obligatoire";
    if (!auteur.trim()) errs.auteur = "Obligatoire";
    if (!contenu.trim()) errs.contenu = "Obligatoire";
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await onSave({ titre: titre.trim(), auteur: auteur.trim(), contenu: contenu.trim() });
    setLoading(false);
  };

  const field = (label, value, setValue, key, multiline = false) => (
    <div style={ms.field}>
      <label style={ms.label}>{label}</label>
      {multiline ? (
        <textarea
          value={value}
          rows={5}
          onChange={(e) => { setValue(e.target.value); setErrors(p => ({ ...p, [key]: "" })); }}
          style={{ ...ms.input, resize: "none" }}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => { setValue(e.target.value); setErrors(p => ({ ...p, [key]: "" })); }}
          style={ms.input}
        />
      )}
      {errors[key] && <span style={ms.error}>{errors[key]}</span>}
    </div>
  );

  return (
    <div style={ms.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={ms.box}>
        <div style={ms.header}>
          <h3 style={ms.title}>{article ? "Modifier l'article" : "Nouvel article"}</h3>
          <button style={ms.close} onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit} style={ms.form}>
          {field("Titre", titre, setTitre, "titre")}
          {field("Auteur", auteur, setAuteur, "auteur")}
          {field("Contenu", contenu, setContenu, "contenu", true)}
          <div style={ms.actions}>
            <button type="button" onClick={onClose} style={ms.btnCancel}>Annuler</button>
            <button type="submit" disabled={loading} style={ms.btnSave}>
              {loading ? "..." : "Enregistrer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const ms = {
  overlay: { position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: "20px" },
  box: { backgroundColor: "#fff", borderRadius: "14px", width: "100%", maxWidth: "480px", padding: "28px", boxShadow: "0 20px 60px rgba(0,0,0,0.25)" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" },
  title: { margin: 0, fontSize: "17px", fontWeight: "700", color: "#1a1a1a" },
  close: { background: "none", border: "none", fontSize: "16px", color: "#999", cursor: "pointer" },
  form: { display: "flex", flexDirection: "column", gap: "14px" },
  field: { display: "flex", flexDirection: "column", gap: "5px" },
  label: { fontSize: "13px", fontWeight: "600", color: "#444" },
  input: { padding: "9px 12px", borderRadius: "8px", border: "1.5px solid #e0e0e0", fontSize: "14px", outline: "none", fontFamily: "inherit" },
  error: { fontSize: "12px", color: "#e07070" },
  actions: { display: "flex", gap: "10px", marginTop: "6px" },
  btnCancel: { flex: 1, padding: "9px", borderRadius: "8px", border: "1.5px solid #e0e0e0", background: "none", fontSize: "14px", cursor: "pointer", color: "#555" },
  btnSave: { flex: 1, padding: "9px", borderRadius: "8px", border: "none", backgroundColor: "#5bbfb5", color: "#fff", fontSize: "14px", fontWeight: "600", cursor: "pointer" },
};

// ─── Login Page ───────────────────────────────────────────────────────────────

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await apiLogin(username, password);
      localStorage.setItem("access_token", res.data.access);
      localStorage.setItem("username", username);
      onLogin(username);
    } catch {
      setError("Identifiants incorrects.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={ls.page}>
      <div style={ls.card}>
        <h2 style={ls.title}>Mini Blog</h2>
        <p style={ls.sub}>Connectez-vous pour accéder au dashboard</p>
        <form onSubmit={handleSubmit} style={ls.form}>
          <div style={ms.field}>
            <label style={ms.label}>Nom d'utilisateur</label>
            <input style={ms.input} value={username} onChange={e => setUsername(e.target.value)} placeholder="admin" />
          </div>
          <div style={ms.field}>
            <label style={ms.label}>Mot de passe</label>
            <input style={ms.input} type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
          </div>
          {error && <p style={ms.error}>{error}</p>}
          <button type="submit" disabled={loading} style={ls.btn}>
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>
      </div>
    </div>
  );
}

const ls = {
  page: { minHeight: "100vh", backgroundColor: "#f0f2f5", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Segoe UI', system-ui, sans-serif" },
  card: { backgroundColor: "#fff", borderRadius: "16px", padding: "40px", width: "100%", maxWidth: "380px", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" },
  title: { margin: "0 0 6px", fontSize: "24px", fontWeight: "700", color: "#1a1a1a", textAlign: "center" },
  sub:   { margin: "0 0 28px", fontSize: "14px", color: "#999", textAlign: "center" },
  form:  { display: "flex", flexDirection: "column", gap: "16px" },
  btn:   { padding: "11px", borderRadius: "8px", border: "none", backgroundColor: "#5bbfb5", color: "#fff", fontSize: "15px", fontWeight: "600", cursor: "pointer", marginTop: "4px" },
};

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  // ── Tous les hooks en premier, avant tout return conditionnel ──
  const [currentUser, setCurrentUser] = useState(() => localStorage.getItem("username"));
  const [activeNav, setActiveNav] = useState("Articles");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("username");
    setCurrentUser(null);
  };

  const fetchArticles = async () => {
    try {
      setError(null);
      setLoading(true);
      const res = await getArticles();
      setRows(res.data);
    } catch (err) {
      if (err.response?.status === 401) handleLogout();
      else setError("Impossible de charger les articles. Le serveur Django est-il démarré ?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser) fetchArticles();
    else setLoading(false);
  }, [currentUser]);

  // ── Handlers ──
  const handleCreate = () => { setEditingArticle(null); setModalOpen(true); };
  const handleEdit = (article) => { setEditingArticle(article); setModalOpen(true); };

  const handleSave = async (data) => {
    try {
      if (editingArticle) {
        await updateArticle(editingArticle.id, data);
      } else {
        await createArticle(data);
      }
      await fetchArticles();
      setModalOpen(false);
    } catch {
      alert("Erreur lors de l'enregistrement.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cet article ?")) return;
    try {
      await deleteArticle(id);
      setRows((prev) => prev.filter((a) => a.id !== id));
    } catch {
      alert("Erreur lors de la suppression.");
    }
  };

  const formatDate = (d) => d ? new Date(d).toISOString().slice(0, 10) : "";

  // ── Return conditionnel après tous les hooks ──
  if (!currentUser) return <LoginPage onLogin={(u) => setCurrentUser(u)} />;

  const filters = [
    { label: "Create New", action: handleCreate },
    { label: "Read All", action: fetchArticles },
  ];

  return (
    <div style={styles.layout}>
        <div style={styles.body}>
          {/* Sidebar */}
          <aside style={styles.sidebar}>
            <nav style={styles.nav}>
              {navItems.map((item) => (
                <button
                  key={item.label}
                  style={{
                    ...styles.navItem,
                    ...(activeNav === item.label ? styles.navItemActive : {}),
                  }}
                  onClick={() => {
                    setActiveNav(item.label);
                    if (item.label === "New Article") handleCreate();
                  }}
                >
                  <span style={{ ...styles.navIcon, color: activeNav === item.label ? "#5bbfb5" : "#666" }}>
                    {item.icon}
                  </span>
                  <span style={styles.navLabel}>{item.label}</span>
                  {item.hasArrow && (
                    <svg width="14" height="14" fill="none" stroke="#aaa" strokeWidth="2" viewBox="0 0 24 24" style={{ marginLeft: "auto" }}>
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  )}
                </button>
              ))}
            </nav>

            <div style={styles.userRow}>
              <div style={styles.userAvatar}><UserIcon /></div>
              <span style={styles.userName}>{currentUser}</span>
              <button onClick={handleLogout} title="Déconnexion" style={styles.logoutBtn}>
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
              </button>
            </div>
          </aside>

          {/* Main content */}
          <main style={styles.main}>
            <h1 style={styles.pageTitle}>Articles</h1>

            {/* Action buttons */}
            <div style={styles.filterRow}>
              {filters.map((f) => (
                <button key={f.label} style={styles.filterBtn} onClick={f.action}>
                  {f.label}
                </button>
              ))}
            </div>

            <div style={styles.card}>
              {loading && <p style={{ color: "#999", fontSize: "14px", padding: "20px" }}>Chargement...</p>}
              {error && <p style={{ color: "#e07070", fontSize: "14px", padding: "20px" }}>{error}</p>}

              {!loading && !error && (
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Title</th>
                      <th style={styles.th}>Author</th>
                      <th style={styles.th}>Date</th>
                      <th style={styles.th}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.length === 0 && (
                      <tr>
                        <td colSpan={4} style={{ ...styles.td, color: "#aaa", textAlign: "center", padding: "30px 0" }}>
                          Aucun article. Cliquez sur "Create New".
                        </td>
                      </tr>
                    )}
                    {rows.map((article) => (
                      <tr key={article.id} style={styles.tr}>
                        <td style={styles.td}>{article.titre}</td>
                        <td style={{ ...styles.td, color: "#888" }}>{article.auteur}</td>
                        <td style={{ ...styles.td, color: "#888" }}>{formatDate(article.date_creation)}</td>
                        <td style={styles.tdActions}>
                          <button style={styles.actionBtn} title="Edit" onClick={() => handleEdit(article)}>
                            <EditIcon />
                          </button>
                          <button style={{ ...styles.actionBtn, color: "#e07070" }} title="Delete" onClick={() => handleDelete(article.id)}>
                            <DeleteIcon />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </main>
        </div>

      {/* Modal */}
      {modalOpen && (
        <ArticleModal
          article={editingArticle}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = {
  layout: {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: "#f0f2f5",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
  },
  body: { display: "flex", flex: 1 },
  sidebar: {
    width: "220px", flexShrink: 0, backgroundColor: "#fff",
    borderRight: "1px solid #ebebeb", padding: "24px 12px",
    display: "flex", flexDirection: "column", justifyContent: "space-between",
  },
  nav: { display: "flex", flexDirection: "column", gap: "2px" },
  navItem: {
    display: "flex", alignItems: "center", gap: "10px",
    padding: "9px 12px", borderRadius: "8px", border: "none",
    background: "none", cursor: "pointer", textAlign: "left",
    fontSize: "14px", color: "#444", transition: "background 0.15s",
  },
  navItemActive: { backgroundColor: "#f0faf9", color: "#333", fontWeight: "500" },
  navIcon: { display: "flex", alignItems: "center" },
  navLabel: { flex: 1 },
  userRow: {
    display: "flex", alignItems: "center", gap: "8px",
    padding: "8px 12px", marginTop: "8px", borderTop: "1px solid #f0f0f0",
  },
  userAvatar: {
    width: "30px", height: "30px", borderRadius: "50%",
    backgroundColor: "#e8e8e8", display: "flex", alignItems: "center",
    justifyContent: "center", color: "#666",
  },
  userName: { fontSize: "13px", color: "#555", flex: 1 },
  logoutBtn: { background: "none", border: "none", cursor: "pointer", color: "#bbb", display: "flex", padding: "2px" },
  main: { flex: 1, backgroundColor: "#f0f2f5", padding: "32px 36px" },
  pageTitle: { margin: "0 0 16px", fontSize: "26px", fontWeight: "700", color: "#1a1a1a" },
  filterRow: { display: "flex", gap: "8px", marginBottom: "20px", flexWrap: "wrap" },
  filterBtn: {
    padding: "6px 16px", borderRadius: "20px",
    border: "1.5px solid #d0e8e6", backgroundColor: "#f5fafa",
    color: "#4a8a85", fontSize: "13px", cursor: "pointer",
    fontWeight: "500", transition: "all 0.15s",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    border: "1px solid #ebebeb",
    overflow: "hidden",
  },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { textAlign: "left", fontSize: "13px", fontWeight: "600", color: "#333", padding: "14px 20px", borderBottom: "1px solid #eee" },
  tr: { borderBottom: "1px solid #f5f5f5" },
  td: { padding: "14px 20px", fontSize: "14px", color: "#333" },
  tdActions: { padding: "14px 20px", display: "flex", gap: "8px", alignItems: "center" },
  actionBtn: { background: "none", border: "none", cursor: "pointer", color: "#5bbfb5", display: "flex", alignItems: "center", padding: "2px" },
};
