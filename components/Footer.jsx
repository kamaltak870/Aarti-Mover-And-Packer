"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Truck, Phone, Mail, MapPin, Clock } from "lucide-react";
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaYoutube, FaXTwitter } from "react-icons/fa6";

import { siteConfig } from "@/config/site";
import Container from "@/components/Container";

const easePremium = [0.16, 1, 0.3, 1];

const socialIcons = {
  instagram: FaInstagram,
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
  x: FaXTwitter,
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easePremium } },
};

export default function Footer() {
  const { company, footer, services } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.08 }}
          className="grid grid-cols-1 gap-12 py-16 md:grid-cols-12"
        >
          <motion.div variants={fadeUp} className="md:col-span-3">
            <a href="/#home" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 text-ink">
                <Truck className="h-[18px] w-[18px]" />
              </span>
              <span className="font-display text-[17px] font-semibold text-paper">{company.name}</span>
            </a>
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-paper/60">{footer.description}</p>
            {/* <div className="mt-6 flex items-center gap-3">
              {company.social.map((s) => {
                const SocialIcon = socialIcons[s.platform];
                return (
                  <a
                    key={s.platform}
                    href={s.url}
                    aria-label={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-paper/15
                      text-paper/70 transition-colors duration-200 hover:border-amber-500 hover:text-amber-400"
                  >
                    {SocialIcon ? <SocialIcon className="h-[15px] w-[15px]" /> : null}
                  </a>
                );
              })}
            </div> */}
          </motion.div>

          <motion.div variants={fadeUp} className="md:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/45">Services</h3>
            <ul className="mt-4 space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-[14px] text-paper/70 transition-colors duration-200 hover:text-paper"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {footer.linkGroups.map((group) => (
            <motion.div key={group.title} variants={fadeUp} className="md:col-span-2">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/45">{group.title}</h3>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[14px] text-paper/70 transition-colors duration-200 hover:text-paper"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          <motion.div variants={fadeUp} id="footer-contact" className="md:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/45">Get in Touch</h3>
            <ul className="mt-4 space-y-3.5 text-[14px] text-paper/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>{company.address.full}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                <a href={`tel:${company.phone.replace(/\s+/g, "")}`} className="hover:text-paper">
                  {company.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                <a href={`mailto:${company.email}`} className="hover:text-paper">
                  {company.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>
                  {company.workingHours.weekdays}
                  <br />
                  {company.workingHours.sunday}
                </span>
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </Container>

      <Container>
        <div className="flex flex-col items-center justify-between gap-3 border-t border-dashed border-paper/15 py-6
          text-center font-mono text-[11px] text-paper/45 sm:flex-row sm:text-left">
          <span>
            © {year} {company.legalName}. All rights reserved.
          </span>
          {/* <span>
            Reg. No. {company.licenseNo} · GSTIN {company.gstin}
          </span> */}
        </div>
      </Container>
    </footer>
  );
}
