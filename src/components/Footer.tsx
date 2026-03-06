import { Linkedin, Instagram, Mail } from "lucide-react";

const socials = [
  { icon: Linkedin, href: "https://www.linkedin.com/company/weinternx/", label: "LinkedIn" },
  { icon: Instagram, href: "https://www.instagram.com/weinternx?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==", label: "Instagram" },
  { icon: Mail, href: "mailto:contact.weintern@gmail.com", label: "Email" },
];

const Footer = () => (
  <footer className="bg-gray-900 text-white py-12 px-4">
    <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <div>
        <div className="text-xl font-extrabold tracking-tight">
          We<span className="text-yellow-400">Intern</span>
        </div>
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} WeIntern. All rights reserved.
        </p>
      </div>

      <div className="flex items-center gap-4">
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            aria-label={s.label}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-yellow-500 transition-colors"
          >
            <s.icon size={18} />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
