import logoImage from "../../assets/images/logo_genkumo.svg";
import { getStructuredData } from "../../data/identity";

const JSON_LD_ESCAPE: Record<string, string> = {
  "<": "\\u003C",
  ">": "\\u003E",
  "&": "\\u0026",
  "\u2028": "\\u2028",
  "\u2029": "\\u2029",
};

function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(
    /[<>&\u2028\u2029]/g,
    (char) => JSON_LD_ESCAPE[char] ?? char,
  );
}

function StructuredData() {
  return (
    <script type="application/ld+json">
      {serializeJsonLd(getStructuredData(logoImage))}
    </script>
  );
}

export default StructuredData;
