"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { ExternalLink, CheckCircle2, ShieldCheck, Eye, X, Network } from "lucide-react";

const CERTIFICATE = {
  id: "google-networking",
  title: "The Bits and Bytes of Computer Networking",
  issuer: "Google",
  platform: "Coursera",
  issueDate: "Dec 26, 2025",
  credentialId: "S07QS76CK60H",
  verifyUrl: "https://www.coursera.org/account/accomplishments/verify/S07QS76CK60H",
  image: "/bitsandbytescertficate.jpeg",
  badge: "Verified Google Credential",
  summary:
    "Comprehensive computer networking credential authorized by Google and certified by Amanda Brophy (Global Director of Google Career Certificates). Validates deep practical knowledge of modern network architecture, transmission layers, protocol analysis, and real-world diagnostics.",
  competencies: [
    "5-Layer Network Architecture (Physical, Data Link, Network, Transport, Application)",
    "TCP/IP & UDP Protocol Analysis, Handshakes & Packet Flow",
    "IPv4 & IPv6 Addressing, Subnetting Math & Routing Protocols (BGP, OSPF)",
    "Core Network Services: DNS Resolution, DHCP Leasing & NAT Routing",
    "Network Diagnostics & Troubleshooting (ping, traceroute, netstat, Wireshark)",
    "Cloud Infrastructure Networking Foundations & Protocol Security",
  ],
};

export default function Certifications() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="certifications" className="relative mx-auto max-w-6xl px-4 sm:px-6 py-20 sm:py-28 z-10">
      <Reveal>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-sans text-xs font-semibold uppercase tracking-widest text-accent-cyan">
                05 &bull; Certified Credentials
              </span>
              <div className="h-[1px] w-12 bg-line" />
            </div>
            <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold text-ivory tracking-tight">
              Certifications &amp; Accreditations
            </h2>
          </div>
        </div>
      </Reveal>

      {/* Featured Single Certificate Showcase Card */}
      <Reveal delay={0.12} className="mt-8 sm:mt-10">
        <div className="glass-panel-interactive w-full rounded-2xl p-6 sm:p-8 border border-line relative overflow-hidden group">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Certificate Preview Frame (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="overflow-hidden rounded-xl border border-line bg-ink/90 group/img shadow-glass">
                {/* Browser-style Top Bar */}
                <div className="flex items-center justify-between border-b border-line bg-panel-solid px-3.5 py-2 font-mono text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-[11px] text-muted font-sans font-medium">Google Career Certificate &bull; Amanda Brophy</span>
                  <div className="w-6" />
                </div>

                {/* Image Preview with Hover Action */}
                <div
                  className="relative aspect-[16/11] w-full overflow-hidden bg-ink/90 cursor-pointer"
                  onClick={() => setModalOpen(true)}
                  title="Click to view full certificate"
                >
                  <img
                    src={CERTIFICATE.image}
                    alt={CERTIFICATE.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
                  />
                  <div className="absolute inset-0 bg-ink/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
                    <span className="rounded-xl border border-accent-cyan bg-panel-solid/90 px-3.5 py-1.5 font-sans text-xs font-semibold text-accent-cyan flex items-center gap-1.5 shadow-glow-cyan">
                      <Eye className="h-3.5 w-3.5" />
                      <span>Click to Enlarge</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons Below Image */}
              <div className="mt-3.5 flex items-center gap-2.5">
                <button
                  onClick={() => setModalOpen(true)}
                  className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-line bg-panel-light/70 px-3 py-2 font-sans text-xs font-semibold text-ivory hover:border-accent-cyan/50 hover:bg-accent-cyan/10 transition-all"
                >
                  <Eye className="h-3.5 w-3.5 text-accent-cyan" />
                  <span>View Certificate</span>
                </button>
                <a
                  href={CERTIFICATE.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-accent-emerald/40 bg-accent-emerald/10 px-3 py-2 font-sans text-xs font-semibold text-accent-emerald hover:bg-accent-emerald/20 transition-all"
                >
                  <span>Verify Online</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Right Column: Details & Technical Competencies (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                {/* Badges Row */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-sans text-[11px] rounded-full border border-accent-emerald/40 bg-accent-emerald/20 text-accent-emerald px-3 py-0.5 font-semibold flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>{CERTIFICATE.badge}</span>
                  </span>
                  <span className="font-sans text-xs font-medium text-muted">
                    Issued: {CERTIFICATE.issueDate}
                  </span>
                  <span className="font-sans text-[10px] rounded-full border border-line bg-panel-light px-2.5 py-0.5 font-medium text-muted">
                    {CERTIFICATE.platform}
                  </span>
                </div>

                {/* Title */}
                <div className="mt-3.5 flex items-start gap-3">
                  <div className="rounded-xl border border-line bg-panel-light p-2.5 shrink-0 mt-0.5">
                    <Network className="h-5 w-5 text-accent-emerald" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-ivory group-hover:text-accent-cyan transition-colors">
                      {CERTIFICATE.title}
                    </h3>
                    <p className="mt-1 font-sans text-xs sm:text-sm text-muted">
                      Authorized by <span className="text-ivory font-semibold">{CERTIFICATE.issuer}</span> &bull; Google Career Certificates
                    </p>
                  </div>
                </div>

                {/* Summary */}
                <p className="mt-4 text-xs sm:text-sm text-muted leading-relaxed">
                  {CERTIFICATE.summary}
                </p>

                {/* Demonstrated Competencies Grid */}
                <div className="mt-5 space-y-2.5">
                  <p className="font-sans text-[11px] uppercase tracking-wider font-bold text-accent-cyan">
                    Demonstrated Competencies &amp; Knowledge Areas
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {CERTIFICATE.competencies.map((comp, cIdx) => (
                      <div key={cIdx} className="flex items-start gap-2 rounded-lg border border-line/60 bg-panel-light/40 p-2.5 text-xs text-ivory/90 leading-relaxed">
                        <CheckCircle2 className="h-3.5 w-3.5 text-accent-purple shrink-0 mt-0.5" />
                        <span>{comp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="mt-6 pt-4 border-t border-line flex items-center justify-between flex-wrap gap-2">
                <div className="font-mono text-[11px] text-muted">
                  Credential ID: <span className="text-accent-purple font-semibold">{CERTIFICATE.credentialId}</span>
                </div>

                <a
                  href={CERTIFICATE.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-xs font-semibold text-accent-cyan hover:text-accent-purple transition-colors flex items-center gap-1.5"
                >
                  <span>Verify Authenticity on Coursera</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Certificate Lightbox Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-ink/85 backdrop-blur-xl animate-fadeIn"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="glass-panel w-full max-w-4xl rounded-2xl border border-line shadow-glass overflow-hidden flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-line px-4 sm:px-6 py-3.5 bg-panel-solid/90">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-accent-emerald shrink-0" />
                <span className="font-sans text-xs sm:text-sm font-bold text-ivory">
                  {CERTIFICATE.title}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={CERTIFICATE.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:flex items-center gap-1 rounded-lg border border-accent-cyan/40 bg-accent-cyan/10 px-3 py-1 font-sans text-xs font-semibold text-accent-cyan hover:bg-accent-cyan/20 transition-all"
                >
                  <span>Verify on Coursera</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-line bg-panel-light p-1.5 text-muted hover:text-ivory transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Image View */}
            <div className="p-3 sm:p-5 overflow-auto flex items-center justify-center bg-ink/95">
              <img
                src={CERTIFICATE.image}
                alt={CERTIFICATE.title}
                className="max-h-[75vh] w-auto rounded-lg border border-line object-contain shadow-2xl"
              />
            </div>

            {/* Modal Footer */}
            <div className="border-t border-line px-4 py-2.5 bg-panel-solid flex items-center justify-between sm:hidden">
              <a
                href={CERTIFICATE.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs font-semibold text-accent-cyan"
              >
                <span>Verify on Coursera</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <button
                onClick={() => setModalOpen(false)}
                className="text-xs text-muted hover:text-ivory"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
