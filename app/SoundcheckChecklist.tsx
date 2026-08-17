"use client";

import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "ollim-worship-soundcheck-v1";

const checklist = [
  "Power station과 모든 장비의 전원 상태 확인",
  "MacBook에서 UAD Console과 REAPER 실행",
  "Apollo x4 CH 1–4 입력 신호 확인",
  "ADA8200 CH 5–12 입력 신호 확인",
  "CH 1 · 진선희 · SM7B 레벨 확인",
  "CH 2 · 박한별 · SM7B 레벨 확인",
  "CH 3–4 담당 보컬 배정 및 E945 레벨 확인",
  "CH 5–12 소스와 담당자 라벨 확정",
  "Yamaha P-45 headphone out 입력 확인",
  "Electric Guitar · Bass 입력 확인",
  "Electronic Drum 모델, 출력 및 채널 확인",
  "QSC 좌·우 A IN 연결 · LINE 모드 · GAIN A 0 dB 확인",
  "Voxfull 인이어 4대 각각의 신호 확인",
  "XLR 및 1/4″ 케이블 연결 상태 확인",
  "UAD Console 및 REAPER 설정 저장",
];

export function SoundcheckChecklist() {
  const [checked, setChecked] = useState<number[]>([]);

  useEffect(() => {
    let restored: number[] = [];
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as number[];
        restored = parsed.filter((item) => Number.isInteger(item));
      }
    } catch {
      // The checklist still works when storage is unavailable.
    }

    const restoreTimer = window.setTimeout(() => setChecked(restored), 0);
    return () => window.clearTimeout(restoreTimer);
  }, []);

  const progress = useMemo(
    () => Math.round((checked.length / checklist.length) * 100),
    [checked.length],
  );

  function toggleItem(index: number) {
    const next = checked.includes(index)
      ? checked.filter((item) => item !== index)
      : [...checked, index];

    setChecked(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Keep the current in-memory state when storage is unavailable.
    }
  }

  function resetChecklist() {
    setChecked([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Nothing else is required when storage is unavailable.
    }
  }

  const complete = checked.length === checklist.length;

  return (
    <div className="checklist-panel">
      <div className="progress-header">
        <div>
          <span>LIVE PROGRESS</span>
          <strong>{String(checked.length).padStart(2, "0")} / {checklist.length}</strong>
        </div>
        <button type="button" onClick={resetChecklist} disabled={checked.length === 0}>
          초기화
        </button>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-label="사운드체크 진행률"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <span style={{ width: `${progress}%` }} />
      </div>
      <ol className="checklist-items">
        {checklist.map((item, index) => {
          const isChecked = checked.includes(index);
          return (
            <li key={item} className={isChecked ? "is-checked" : ""}>
              <label>
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleItem(index)}
                />
                <span className="custom-check" aria-hidden="true">✓</span>
                <span className="check-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="check-copy">{item}</span>
              </label>
            </li>
          );
        })}
      </ol>
      <div className={`completion-message ${complete ? "is-complete" : ""}`} aria-live="polite">
        <span aria-hidden="true">{complete ? "✓" : "↗"}</span>
        <div>
          <strong>{complete ? "Ready for Worship." : "하나씩 확인하면 됩니다."}</strong>
          <p>{complete ? "모든 채널과 출력이 준비되었습니다." : "체크 항목을 누르면 진행 상황이 저장됩니다."}</p>
        </div>
      </div>
    </div>
  );
}
