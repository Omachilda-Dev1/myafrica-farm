"use client";

import Link from "next/link";
import { FadeInUp } from "@/components/ui/animated";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Leaf,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Instagram,
  Linkedin,
  Facebook,
  ArrowRight,
} from "lucide-react";

const footerLinks = {
  invest: [
    { label: "Marketplace", href: "/marketplace" },
    { label: "How It Works", href: "#" },
    { label: "Risk Assessment", href: "#" },
    { label: "Investment Calculator", href: "#" },
  ],
  company: [
    { label: "About Us", href: "#" },
    { label: "Our Mission", href: "#" },
    { label: "Press & Media", href: "#" },
    { label: "Careers", href: "#" },
  ],
  resources: [
    { label: "Help Center", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Investor Guide", href: "#" },
    { label: "FAQs", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "Compliance", href: "#" },
  ],
};

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Facebook, href: "#", label: "Facebook" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Newsletter Section */}
      <div className="border-t border-border/50">
        <div className="container mx-auto px-4 md:px-6 py-16">
          <FadeInUp>
            <div className="glass-heavy rounded-3xl p-8 md:p-12 max-w-4xl mx-auto text-center">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Stay Updated on New Opportunities
              </h3>
              <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
                Get early access to premium farm investments and exclusive insights
                delivered straight to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="rounded-xl bg-background/50 border-border/50 text-foreground placeholder:text-muted-foreground"
                />
                <Button className="rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground whitespace-nowrap group">
                  Subscribe
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </FadeInUp>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-muted/30">
        <div className="container mx-auto px-4 md:px-6 py-16">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-12">
            {/* Brand Column */}
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-primary" />
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-bold tracking-tight text-foreground">
                    MyAfrica
                  </span>
                  <span className="text-xs text-primary font-medium -mt-1">FARM</span>
                </div>
              </Link>
              <p className="text-muted-foreground text-sm mb-6 max-w-xs">
                Empowering investors to grow wealth while supporting sustainable
                agriculture across Africa.
              </p>
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  Nairobi, Kenya
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  invest@myafricafarm.com
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  +254 700 123 456
                </div>
              </div>
            </div>

            {/* Invest Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Invest</h4>
              <ul className="space-y-3">
                {footerLinks.invest.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Resources</h4>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/50">
          <div className="container mx-auto px-4 md:px-6 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                &copy; {new Date().getFullYear()} MyAfrica Farm. All rights reserved.
              </p>
              <div className="flex items-center gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
