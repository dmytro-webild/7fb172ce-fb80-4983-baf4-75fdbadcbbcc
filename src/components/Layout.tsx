import { Outlet } from "react-router-dom";
import NavbarHairline from "@/components/navbars/NavbarHairline";
import FooterQuietColumns from "@/components/sections/footer/FooterQuietColumns";
import { Scissors } from "lucide-react";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairline
          brand="028 Barber Shop"
          logoIcon={Scissors}
          navItems={[
            {
              name: "Services",
              href: "#product"
            },
            {
              name: "Barbers",
              href: "#team"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Visit Us",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterQuietColumns
          brand="028 Barber Shop"
          brandIcon={Scissors}
          description="Federal Way's destination for precision haircuts, clean fades, and expert beard grooming in a relaxed community atmosphere."
          columns={[
            {
              title: "Explore",
              items: [
                {
                  label: "Precision Cuts",
                  href: "#hero"
                },
                {
                  label: "Services & Rates",
                  href: "#pricing"
                },
                {
                  label: "Our Barbers",
                  href: "#team"
                },
                {
                  label: "Reviews",
                  href: "#testimonial"
                },
                {
                  label: "FAQ",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Visit Us",
              items: [
                {
                  label: "1414 South 324th St #B108",
                  href: "#contact"
                },
                {
                  label: "Federal Way, WA 98003",
                  href: "#contact"
                },
                {
                  label: "(206) 429-2482",
                  href: "tel:2064292482"
                },
                {
                  label: "Opens daily at 10:00 AM",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Legal",
              items: [
                {
                  label: "Privacy Policy",
                  href: "#"
                },
                {
                  label: "Terms of Service",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 028 Barber Shop. All rights reserved."
        />
      </footer>
    </div>
  );
}
