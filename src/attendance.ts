export interface AttendanceSummary {
  attended: number;
  total: number;
  percentage: number;
  safeToSkip: number;
  mustAttend: number;
  onTrack: boolean;
}

export function attendanceSummary(
  attended: number,
  total: number,
  targetPct = 75
): AttendanceSummary {
  if (attended < 0 || total < 0 || attended > total) {
    throw new Error("attended must be between 0 and total");
  }
  if (targetPct <= 0 || targetPct >= 100) {
    throw new Error("targetPct must be between 0 and 100");
  }

  const target = targetPct / 100;
  if (total === 0) {
    return { attended, total, percentage: 100, safeToSkip: 0, mustAttend: 0, onTrack: true };
  }

  const percentage = Number(((attended / total) * 100).toFixed(2));
  const onTrack = attended / total >= target;

  let safeToSkip = 0;
  let mustAttend = 0;

  if (onTrack) {
    safeToSkip = Math.max(0, Math.floor(attended / target - total));
  } else {
    mustAttend = Math.max(0, Math.ceil((target * total - attended) / (1 - target)));
  }

  return { attended, total, percentage, safeToSkip, mustAttend, onTrack };
}
