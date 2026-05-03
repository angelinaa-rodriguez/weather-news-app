export const fmtTime = (unix, tz = 0) => {
  const d = new Date((unix + tz) * 1000);
  return d.toUTCString().match(/\d\d:\d\d/)[0];
};

export const fmtHour = (unix, tz = 0) => {
  const d = new Date((unix + tz) * 1000);
  const h = d.getUTCHours();
  const ampm = h >= 12 ? "PM" : "AM";
  const hr = h % 12 || 12;
  return `${hr}${ampm}`;
};

export const fmtDay = (unix, tz = 0) => {
  const d = new Date((unix + tz) * 1000);
  return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getUTCDay()];
};

export const iconUrl = (code) =>
  `https://openweathermap.org/img/wn/${code}@2x.png`;
