import type { Dictionary } from "@/i18n/dictionaries";

export function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-t border-wild-100 py-6 text-center text-sm text-wild-700">
      {dict.footer.rights}
    </footer>
  );
}
