import type { Metadata } from "next";
import { Contact } from "@/sections/contact";

export const metadata: Metadata = {
  title: "Contact | IDYNTYFIERS TECHNOLOGY PVT LTD",
  description:
    "Tell Idyntifiers about your business challenge or digital product idea.",
};

export default function ContactPage() {
  return (
    <main>
      <Contact />
    </main>
  );
}
