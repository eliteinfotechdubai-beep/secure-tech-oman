import Link from "next/link";
import { BrandSeoFaqs, BrandSeoSection, type BrandSeoFaq } from "@/components/brand/brand-seo-section";

// SEO copy for /brands/ruijie, rendered on the server below the product grid. The wording
// is the supplied copy, kept as written; only the heading levels moved down one step
// because the grid already renders the page's <h1> (the brand name).

const RUIJIE_FAQS: BrandSeoFaq[] = [
  {
    question: "Is Ruijie a good brand for business WiFi?",
    answer:
      "Yes. Ruijie makes access points, controllers, PoE switches and firewalls, so one vendor can cover a business Wi-Fi network end to end.",
  },
  {
    question: "How do I reset my Ruijie router?",
    answer:
      "Hold the reset button until the device restarts. Hold time varies by model, so check the manual for yours.",
  },
  {
    question: "What is the difference between Ruijie and Reyee?",
    answer:
      "Reyee is Ruijie's sub-brand for small and midsize businesses. Both come from the same company, so the difference is market focus.",
  },
  {
    question: "How do I set up a Ruijie access point?",
    answer:
      "Power the access point through a PoE switch, then configure it in the Ruijie Cloud app or web interface, following your model's guide.",
  },
  {
    question: "Is Ruijie Cloud free to use?",
    answer:
      "Ruijie states core Ruijie Cloud functions are free for supported devices. Confirm the exact terms for your model when requesting a quote.",
  },
  {
    question: "Where can I buy Ruijie routers in Oman?",
    answer: (
      <>
        Secure Tech Oman, an authorised dealer, quotes Ruijie routers for bulk and project orders
        through the <Link href="/contact">Contact Us</Link> page.
      </>
    ),
  },
];

export function RuijieBrandContent() {
  return (
    <BrandSeoSection title="Choosing an Authorised Ruijie Supplier in Oman for Your Project Network">
      <p>
        A small fit-out slips by a week because the access points arrive after the switches, and
        the switches turn out to carry too little PoE for the cameras already on site. Mixed
        sourcing causes that kind of delay, and it also makes quotes hard to compare.
      </p>
      <p>
        Secure Tech Oman is an authorised Ruijie supplier in Oman, so contractors, integrators
        and IT teams can get switching, wireless and security gateways on one quote. As a Ruijie
        distributor in Oman, it lists the full range of Ruijie networking products, from PoE
        switches and Wi-Fi access points to firewalls and controllers, so you can match every
        part to the project from one catalogue.
      </p>

      <h3>What does Secure Tech Oman supply from the Ruijie range?</h3>
      <p>
        Most network jobs need the same few things, a way to connect devices, wireless coverage
        and a secure link to the internet. Secure Tech Oman is a Ruijie distributor in Oman that
        supplies all three, and the full list of Ruijie networking products sits on one page so
        you can build your order without searching across sellers.
      </p>

      <h4>Switches</h4>
      <p>
        A switch is the box that connects your computers, cameras, phones and Wi-Fi units to one
        network. Secure Tech Oman supplies{" "}
        <Link href="/collections/networking-ruijie-network-switches">Ruijie network switches</Link>{" "}
        in the types below.
      </p>
      <ul>
        <li>
          <strong>Managed switches:</strong>{" "}
          <Link href="/collections/networking-ruijie-managed-switches">
            Ruijie managed switches
          </Link>{" "}
          let your IT team set rules, split the network into groups and watch traffic: They suit
          offices, hotels and schools that need control.
        </li>
        <li>
          <strong>Unmanaged switches:</strong>{" "}
          <Link href="/collections/networking-ruijie-unmanaged-switches">
            Ruijie unmanaged switches
          </Link>{" "}
          work as soon as you plug them in. They suit small offices, shops and simple extensions
          where nothing needs setting up.
        </li>
        <li>
          <strong>PoE switches:</strong> PoE means power over Ethernet.{" "}
          <Link href="/collections/networking-ruijie-poe-switches">Ruijie PoE switches</Link> send
          power and data through one network cable, so cameras and Wi-Fi units do not need a
          separate power point.
        </li>
        <li>
          <strong>SFP modules:</strong>{" "}
          <Link href="/collections/networking-ruijie-sfp-modules">Ruijie SFP modules</Link> are
          small plug-in parts that let a switch connect over fibre cable. Buildings with long
          distances between floors or blocks often need them.
        </li>
      </ul>

      <h4>Wi-Fi and wireless links</h4>
      <p>
        <strong>Access points:</strong>{" "}
        <Link href="/collections/networking-ruijie-wi-fi-access-points">
          Ruijie Wi-Fi access points
        </Link>{" "}
        give wireless coverage across offices, hotels, schools and clinics. One unit covers only
        a limited area, so most sites fit several, spaced so every floor and room has a signal.
        Secure Tech Oman works as a Ruijie access points supplier in Oman, so you can order the
        access points together with the PoE switches that power them and avoid mismatched parts.
      </p>
      <p>
        <strong>Wireless bridges:</strong>{" "}
        <Link href="/collections/networking-ruijie-wireless-bridges">Ruijie wireless bridges</Link>{" "}
        link two points without cable. Typical uses are joining two buildings, or connecting a
        gate, car park or outdoor camera to the main network. They help when digging or cabling
        would cost too much or take too long, though the two ends need a clear line of sight.
      </p>

      <h4>Routers, firewalls and control</h4>
      <p>
        <strong>Wi-Fi routers:</strong>{" "}
        <Link href="/collections/networking-ruijie-wi-fi-routers">Ruijie Wi-Fi routers</Link>{" "}
        connect your site to the internet and share that connection with every device inside.
        Smaller offices and shops often use one router for both internet and Wi-Fi, while bigger
        sites place it in front of switches and access points. If you are comparing Ruijie
        routers distributors in Oman, ask each one which models they can supply and in what
        quantity.
      </p>
      <p>
        <strong>Firewalls:</strong>{" "}
        <Link href="/collections/networking-ruijie-firewalls">Ruijie firewalls</Link> sit between
        your network and the internet and block unwanted traffic. Company offices and multi-site
        businesses use them to protect staff data, files and systems. They also let the IT team
        decide who can reach what, which matters once you have guests, contractors or several
        branches on the same network.
      </p>
      <p>
        <strong>Network controllers:</strong>{" "}
        <Link href="/collections/networking-ruijie-network-controllers">
          Ruijie network controllers
        </Link>{" "}
        let you manage many access points and other devices from one screen, instead of logging
        in to each one. On a larger site this saves hours at setup and makes later changes much
        faster, such as updating a Wi-Fi password across every floor.
      </p>

      <h3>Ready to Order Ruijie Network Equipment for Your Site?</h3>
      <p>
        Buying network equipment goes smoothly when every part comes from one supplier and fits
        the plan. Secure Tech Oman is an authorised Ruijie supplier in Oman for contractors,
        integrators, resellers and company IT teams, and it supplies the full set of Ruijie
        networking products on one quote.
      </p>
      <p>
        Your next step is simple. Send us your model list, your quantities and the PoE power your
        cameras and access points need. If you are still choosing, tell us the floor plan and the
        number of devices, and we will suggest the right products. Buyers who need Ruijie routers
        distributors in Oman for a project can ask for bulk or wholesale pricing in the same
        request.
      </p>
      <p>
        As a Ruijie distributor in Oman, we also answer questions about Ruijie Reyee Oman ranges.
        If you are looking for a Ruijie access points supplier in Oman for a new site, you can
        book a consultation before you commit to a large order.{" "}
        <Link href="/contact">Request your Ruijie quote from Secure Tech Oman</Link> today and get
        a clear quote you can compare with any other.
      </p>

      <BrandSeoFaqs faqs={RUIJIE_FAQS} />
    </BrandSeoSection>
  );
}
