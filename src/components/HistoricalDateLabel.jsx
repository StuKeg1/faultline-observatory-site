import { Link } from "react-router-dom";
import { HISTORICAL_DATE_EXPLANATION, publicAssessmentDate, publicDateFromHistory, isUnconfirmedHistoricalDate } from "../data/historicalDatePresentation.js";
import "./HistoricalDateLabel.css";

/** One consistent public rendering of a recorded-but-unverified issue date. */
export function HistoricalDateLabel({ assessment, date, history = [], noteId = "historical-date-note" }) {
  const matching = assessment ?? history.find(item => item.date === date && isUnconfirmedHistoricalDate(item));
  if (!isUnconfirmedHistoricalDate(matching)) return <>{date ?? assessment?.date}</>;
  return (
    <span className="historical-date-unconfirmed">
      {publicAssessmentDate(matching)}
      {" "}
      <a href={`#${noteId}`} className="historical-date-marker"
        aria-label="Original assessment date unconfirmed; read date explanation" title="Original assessment date unconfirmed">†</a>
    </span>
  );
}

export function HistoricalDateNote({ history }) {
  if (!history.some(isUnconfirmedHistoricalDate)) return null;
  return (
    <p id="historical-date-note" className="narrative-context historical-date-note" role="note">
      <span aria-hidden="true">† </span>{HISTORICAL_DATE_EXPLANATION}{" "}
      <Link to="/methodology/#historical-dates">About historical dates</Link>.
    </p>
  );
}

export { publicDateFromHistory };
