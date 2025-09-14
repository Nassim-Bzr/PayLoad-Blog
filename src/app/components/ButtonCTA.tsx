import Link from "next/link";

// src/components/ButtonCTA.tsx
type ButtonCTAProps = {
  label: string;
  url: string;
  style?: "primary" | "secondary";
};

export default function ButtonCTA({ label, url, style = "primary" }: ButtonCTAProps) {
	return (
    <Link
      href={url}
      style={{
      display: "inline-block",
      borderRadius: "5px",
      textAlign: "center",
      padding: "3px 6px",
      background: "#9C1656",
      color: "white",
      textDecoration: "none"
      }}
      className={`inline-block w-full text-center px-6 py-3 rounded-md font-semibold text-white transition
        ${style === "primary" ? "bg-[#9C1656] hover:bg-[#7A1246]" : "bg-gray-600 hover:bg-gray-700"}`}
    >
      {label}
    </Link>
  );
}
