import { translate } from "./i18n";

export default function NotFound() {
  return (
    <main className="container missing">
      <h1>{translate("en", "error.title")}</h1>
      <a className="primary" href="/">
        {translate("en", "error.home")}
      </a>
    </main>
  );
}
