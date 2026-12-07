export function withOutMoment(dateStr) {
  if (dateStr.length !== 10) return null;
  if (dateStr[2] !== "-" || dateStr[5] !== "-") return null;

  const parts = dateStr.split("-");
  if (parts.length !== 3) return null;

  const [strDay, strMonth, strYear] = parts;

  for (const char of strDay + strMonth + strYear) {
    if (char < "0" || char > "9") return null;
  }

  const day = Number(strDay);
  const month = Number(strMonth);
  const year = Number(strYear);

  if (year < 1 || month < 1 || month > 12) return null;

  const leapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const maxDaysInMonth = [
    31,
    leapYear ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];

  if (day < 1 || day > maxDaysInMonth[month - 1]) return null;

  return `${strDay}/${strMonth}/${strYear}`;
}
