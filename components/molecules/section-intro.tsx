import { LocalizedText } from "@/components/atoms/localized-text";

export function SectionIntro({
  section,
}: {
  section: "expertise" | "experience";
}) {
  return (
    <div className="section-intro">
      <h2 className="section-heading">
        <LocalizedText messageKey={`${section}.heading`} />
      </h2>
      <p className="section-copy">
        <LocalizedText messageKey={`${section}.intro`} />
      </p>
    </div>
  );
}
