"use client";
import { useState, useEffect } from "react";
import { Entry, EntryInput, CATEGORIES } from "@/lib/types";

interface Props {
  initial?: Entry | null;
  onSave: (data: EntryInput) => Promise<void>;
  onCancel?: () => void;
}

function today() { return new Date().toISOString().slice(0, 10); }
function nowTime() { return new Date().toTimeString().slice(0, 5); }

export default function EntryForm({ initial, onSave, onCancel }: Props) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [category, setCategory] = useState(initial?.category ?? "Development");
  const [date, setDate] = useState(initial?.date ?? today());
  const [timeStart, setTimeStart] = useState(initial?.timeStart ?? nowTime());
  const [timeEnd, setTimeEnd] = useState(initial?.timeEnd ?? "");
  const [desc, setDesc] = useState(initial?.desc ?? "");
  const [progress, setProgress] = useState(initial?.progress ?? 50);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initial) {
      setTitle(initial.title); setCategory(initial.category);
      setDate(initial.date); setTimeStart(initial.timeStart ?? "");
      setTimeEnd(initial.timeEnd ?? ""); setDesc(initial.desc ?? "");
      setProgress(initial.progress);
    }
  }, [initial]);

  async function handleSave() {
    if (!title.trim()) { alert("กรุณาใส่ชื่องาน"); return; }
    setSaving(true);
    await onSave({ title: title.trim(), category, date, timeStart, timeEnd, desc: desc.trim(), progress });
    setSaving(false);
    if (!initial) {
      setTitle(""); setDesc(""); setProgress(50); setTimeEnd(""); setTimeStart(nowTime());
    }
  }

  const progColor = progress === 100 ? "#00d4aa" : progress > 0 ? "#ffb347" : "#555";

  return (
    <div className="card">
      <div className="card-label">{initial ? "✏️ แก้ไขรายการ" : "＋ เพิ่มรายการงาน"}</div>

      <div className="form-row">
        <div className="form-group" style={{ flex: 2 }}>
          <label>ชื่องาน *</label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)}
            placeholder="เช่น พัฒนา API สำหรับ user auth" />
        </div>
        <div className="form-group">
          <label>หมวดหมู่</label>
          <select value={category} onChange={e => setCategory(e.target.value)}>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>วันที่</label>
          <input type="date" value={date} onChange={e => setDate(e.target.value)} />
        </div>
        <div className="form-group">
          <label>เวลาเริ่ม</label>
          <input type="time" value={timeStart} onChange={e => setTimeStart(e.target.value)} />
        </div>
        <div className="form-group">
          <label>เวลาสิ้นสุด</label>
          <input type="time" value={timeEnd} onChange={e => setTimeEnd(e.target.value)} />
        </div>
      </div>

      <div className="form-group" style={{ marginBottom: 14 }}>
        <label>รายละเอียด</label>
        <textarea value={desc} onChange={e => setDesc(e.target.value)}
          placeholder="สิ่งที่ทำ ปัญหาที่พบ หรือผลลัพธ์ที่ได้..." />
      </div>

      <div className="form-group" style={{ marginBottom: 16 }}>
        <label>ความคืบหน้า</label>
        <div className="slider-wrap">
          <input type="range" min={0} max={100} step={5} value={progress}
            onChange={e => setProgress(Number(e.target.value))} />
          <span className="slider-val" style={{ color: progColor }}>{progress}%</span>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        {onCancel && <button className="btn btn-ghost" onClick={onCancel}>ยกเลิก</button>}
        <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
          {saving ? "กำลังบันทึก..." : initial ? "บันทึกการแก้ไข" : "บันทึก"}
        </button>
      </div>
    </div>
  );
}
