"use client";
import { useState, useEffect, useCallback } from "react";
import { Entry, EntryInput, CATEGORIES } from "@/lib/types";
import { fetchEntries, createEntry, updateEntry, deleteEntry } from "@/lib/api";
import EntryForm from "./components/EntryForm";
import EntryCard from "./components/EntryCard";

type Tab = "log" | "list" | "summary";

function today() { return new Date().toISOString().slice(0, 10); }

function todayTH() {
  return new Date().toLocaleDateString("th-TH", {
    weekday: "short", day: "numeric", month: "short", year: "numeric",
  });
}

export default function Home() {
  const [tab, setTab] = useState<Tab>("log");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [todayEntries, setTodayEntries] = useState<Entry[]>([]);
  const [editEntry, setEditEntry] = useState<Entry | null>(null);
  const [loading, setLoading] = useState(false);

  // List filters
  const [filterCat, setFilterCat] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterDate, setFilterDate] = useState("");

  const loadToday = useCallback(async () => {
    const data = await fetchEntries({ date: today() });
    setTodayEntries(data);
  }, []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    const data = await fetchEntries({
      category: filterCat || undefined,
      status: filterStatus || undefined,
      date: filterDate || undefined,
    });
    setEntries(data);
    setLoading(false);
  }, [filterCat, filterStatus, filterDate]);

  useEffect(() => { loadToday(); }, [loadToday]);
  useEffect(() => { if (tab === "list") loadAll(); }, [tab, loadAll]);
  useEffect(() => { if (tab === "summary") loadAll(); }, [tab, loadAll]);

  async function handleCreate(data: EntryInput) {
    await createEntry(data);
    await loadToday();
  }

  async function handleUpdate(data: EntryInput) {
    if (!editEntry) return;
    await updateEntry(editEntry.id, data);
    setEditEntry(null);
    await loadToday();
    if (tab === "list") await loadAll();
  }

  async function handleDelete(id: number) {
    await deleteEntry(id);
    await loadToday();
    if (tab === "list") await loadAll();
  }

  // Summary
  const allForSummary = tab === "summary" ? entries : [];
  const totalCount = allForSummary.length;
  const doneCount = allForSummary.filter(e => e.progress >= 100).length;
  const avgProg = totalCount ? Math.round(allForSummary.reduce((s, e) => s + e.progress, 0) / totalCount) : 0;

  const catCounts: Record<string, number> = {};
  allForSummary.forEach(e => { catCounts[e.category] = (catCounts[e.category] || 0) + 1; });
  const maxCat = Math.max(...Object.values(catCounts), 1);

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-brand">
          <div className="header-dot" />
          <div>
            <div className="header-title">Work Journal</div>
            <div className="header-date">{todayTH()}</div>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <nav className="tabs">
        {(["log", "list", "summary"] as Tab[]).map(t => (
          <button key={t} className={`tab ${tab === t ? "active" : ""}`} onClick={() => { setTab(t); setEditEntry(null); }}>
            {t === "log" ? "บันทึกงาน" : t === "list" ? "รายการทั้งหมด" : "สรุปภาพรวม"}
          </button>
        ))}
      </nav>

      {/* Tab: Log */}
      {tab === "log" && (
        <main className="content">
          {editEntry ? (
            <EntryForm initial={editEntry} onSave={handleUpdate} onCancel={() => setEditEntry(null)} />
          ) : (
            <EntryForm onSave={handleCreate} />
          )}

          <div>
            <div className="section-head">
              <span className="section-title">รายการวันนี้ ({todayEntries.length})</span>
            </div>
            <div className="entry-list">
              {todayEntries.length === 0
                ? <div className="empty"><div className="empty-icon">☕</div>ยังไม่มีรายการวันนี้</div>
                : todayEntries.map(e => (
                  <EntryCard key={e.id} entry={e}
                    onEdit={en => { setEditEntry(en); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    onDelete={handleDelete} />
                ))}
            </div>
          </div>
        </main>
      )}

      {/* Tab: List */}
      {tab === "list" && (
        <main className="content">
          <div className="filter-bar">
            <select value={filterCat} onChange={e => setFilterCat(e.target.value)}>
              <option value="">ทุกหมวดหมู่</option>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
              <option value="">ทุกสถานะ</option>
              <option value="done">เสร็จแล้ว</option>
              <option value="prog">กำลังทำ</option>
              <option value="todo">ยังไม่เริ่ม</option>
            </select>
            <input type="date" value={filterDate} onChange={e => setFilterDate(e.target.value)} />
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button className="btn btn-sm" onClick={loadAll}>🔄 รีเฟรช</button>
          </div>

          {loading ? (
            <div className="empty">กำลังโหลด...</div>
          ) : entries.length === 0 ? (
            <div className="empty"><div className="empty-icon">📂</div>ไม่พบรายการ</div>
          ) : (
            <div className="entry-list">
              {entries.map(e => (
                <EntryCard key={e.id} entry={e}
                  onEdit={en => { setEditEntry(en); setTab("log"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                  onDelete={handleDelete} />
              ))}
            </div>
          )}
        </main>
      )}

      {/* Tab: Summary */}
      {tab === "summary" && (
        <main className="content">
          <div className="stats-grid">
            <div className="stat-box">
              <div className="stat-label">งานทั้งหมด</div>
              <div className="stat-val">{totalCount}</div>
              <div className="stat-sub">รายการ</div>
            </div>
            <div className="stat-box">
              <div className="stat-label">เสร็จแล้ว</div>
              <div className="stat-val" style={{ color: "#00d4aa" }}>{doneCount}</div>
              <div className="stat-sub">รายการ</div>
            </div>
            <div className="stat-box">
              <div className="stat-label">คืบหน้าเฉลี่ย</div>
              <div className="stat-val" style={{ color: "#ffb347" }}>{avgProg}%</div>
              <div className="stat-sub">โดยรวม</div>
            </div>
          </div>

          <div className="card">
            <div className="card-label">สัดส่วนตามหมวดหมู่</div>
            {Object.keys(catCounts).length === 0 ? (
              <div style={{ color: "var(--text2)", fontSize: 13 }}>ยังไม่มีข้อมูล</div>
            ) : Object.entries(catCounts)
              .sort((a, b) => b[1] - a[1])
              .map(([cat, n]) => (
                <div className="cat-row" key={cat}>
                  <div className="cat-row-head">
                    <span>{cat}</span>
                    <span>{n} รายการ</span>
                  </div>
                  <div className="cat-bar-bg">
                    <div className="cat-bar-fill" style={{ width: `${Math.round((n / maxCat) * 100)}%` }} />
                  </div>
                </div>
              ))}
          </div>
        </main>
      )}
    </div>
  );
}
