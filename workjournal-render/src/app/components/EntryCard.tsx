"use client";
import { Entry } from "@/lib/types";

interface Props {
  entry: Entry;
  onEdit: (e: Entry) => void;
  onDelete: (id: number) => void;
}

function statusBadge(p: number) {
  if (p >= 100) return <span className="badge badge-done">เสร็จแล้ว</span>;
  if (p > 0) return <span className="badge badge-prog">กำลังทำ</span>;
  return <span className="badge badge-todo">ยังไม่เริ่ม</span>;
}

function fmtDate(d: string) {
  return new Date(d + "T12:00").toLocaleDateString("th-TH", {
    day: "numeric", month: "short", year: "numeric",
  });
}

export default function EntryCard({ entry, onEdit, onDelete }: Props) {
  const progColor = entry.progress === 100 ? "#00d4aa" : entry.progress > 0 ? "#ffb347" : "#555";
  const timeParts = [entry.timeStart, entry.timeEnd].filter(Boolean);
  const timeStr = timeParts.join(" – ");

  async function handleDelete() {
    if (confirm("ลบรายการนี้?")) onDelete(entry.id);
  }

  return (
    <div className="entry-card">
      <div className="entry-head">
        <div style={{ flex: 1 }}>
          <div className="entry-title">{entry.title}</div>
          <div className="entry-meta">
            {[entry.category, fmtDate(entry.date), timeStr].filter(Boolean).join(" · ")}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {statusBadge(entry.progress)}
          <div className="entry-actions">
            <button className="btn btn-sm btn-ghost" onClick={() => onEdit(entry)} title="แก้ไข">✏️</button>
            <button className="btn btn-sm btn-danger" onClick={handleDelete} title="ลบ">🗑</button>
          </div>
        </div>
      </div>

      {entry.desc && <div className="entry-desc">{entry.desc}</div>}

      <div className="prog-bar">
        <div className="prog-fill" style={{ width: `${entry.progress}%`, background: progColor }} />
      </div>
      <div className="prog-label">{entry.progress}%</div>
    </div>
  );
}
