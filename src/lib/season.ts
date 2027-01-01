// Between seasons the start page shows a "see you next year" message with a
// countdown. It switches back to the normal start page on its own at this
// moment: midnight on 1 November 2027 in Germany (CET, UTC+1).
export const SEASON_OPENS = "2027-11-01T00:00:00+01:00";
export const SEASON_OPENS_YMD = "2027-11-01";

export function isOffSeason(now = Date.now()): boolean {
  return now < Date.parse(SEASON_OPENS);
}
