//moment
import moment from "moment";

export function withMoment(dateStr) {
  const convert = moment(dateStr, "DD-MM-YYYY", true);
  if (!convert.isValid() || convert.year() < 1) return null;
  return convert.format("DD/MM/YYYY");
}
