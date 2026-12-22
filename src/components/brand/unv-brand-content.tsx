import Link from "next/link";
import { BrandSeoFaqs, BrandSeoSection, type BrandSeoFaq } from "@/components/brand/brand-seo-section";

// SEO copy for /brands/unv, rendered on the server below the product grid. The wording is
// the supplied copy, kept as written; only the heading levels moved down one step because
// the grid already renders the page's <h1> (the brand name).

const UNV_FAQS: BrandSeoFaq[] = [
  {
    question: "Is UNV the same as Uniview?",
    answer:
      "Yes. UNV is the brand name Uniview uses outside China, so model numbers and firmware match under both names.",
  },
  {
    question: "Is Uniview a good brand?",
    answer:
      "Uniview has secured Omani sites such as the Voltamp Energy factory, with a range from entry-level home cameras up to thermal and PTZ models.",
  },
  {
    question: "Where can I buy UNV products in Oman?",
    answer:
      "Order online at Secure Tech or call +968 96079052 for stock and delivery details anywhere in Oman.",
  },
  {
    question: "Which UNV products do you supply?",
    answer:
      "UNV cameras, access control, video intercoms, CCTV monitors, network and PoE switches, wireless devices and flash memory.",
  },
  {
    question: "Are your UNV products original, with a warranty?",
    answer: "Yes. Every unit is genuine UNV stock with manufacturer warranty.",
  },
  {
    question: "Can installers get trade prices on UNV products?",
    answer:
      "Yes. Installers and resellers can request RFQ pricing on bulk orders by emailing sales@securetechoman.com.",
  },
];

export function UnvBrandContent() {
  return (
    <BrandSeoSection title="UNV Supplier in Oman for Cameras, Recorders and Intercoms">
      <p>
        For most businesses in Oman, sourcing is where a security upgrade slows down. UNV stock
        often arrives through overseas sellers, priced in dirhams, with warranty cover that
        depends on the channel. When a recorder fails after handover, a site in Sohar can be left
        waiting on a cross-border return.
      </p>
      <p>
        Secure Tech Oman removes that uncertainty. As a UNV supplier in Oman, it stocks genuine
        UNV security products, from IP cameras and access control to PoE switches, with
        quotations and after-sales support handled locally.
      </p>

      <h3>What UNV Products Can I Get in Oman for My Business?</h3>
      <p>
        The range covers UNV security products for surveillance, entry control and the network
        that ties them together. Camera lines include bullet, turret, PTZ, thermal and AI models,
        split into indoor and outdoor ranges. Beyond cameras there are access controllers, card
        readers, door and indoor stations, PoE switches, CCTV monitors and flash memory. Each
        category has its own page, so you can compare models side by side before ordering.
      </p>

      <h4>Which UNV cameras work best for villas and small shops?</h4>
      <p>
        For a home in Al Ansab or a phone shop in Ruwi, one fixed camera per entrance usually
        covers it.{" "}
        <Link href="/collections/cctv-security-cameras-unv-turret-cameras">
          <strong>UNV Turret Cameras</strong>
        </Link>{" "}
        sit neatly under an eave and avoid the infrared glare a dome cover can pick up at night.
        Size the recorder to how many days of footage you want to keep.
      </p>

      <h4>What are the best UNV cameras for warehouses and large car parks?</h4>
      <p>
        Open ground needs zoom more than pixel count. One pole-mounted PTZ camera in Rusayl
        Industrial Estate can follow a truck from the gate to the loading bay, where three fixed
        cameras would still leave gaps between them. Browse{" "}
        <Link href="/collections/cctv-security-cameras-unv-ptz-cameras">
          <strong>UNV PTZ Cameras</strong>
        </Link>{" "}
        and compare optical zoom ranges first.
      </p>

      <h4>Can UNV cameras work with access control systems?</h4>
      <p>
        Yes. Keeping cameras and entry control under one brand keeps the software side with a
        single vendor. The{" "}
        <Link href="/collections/access-control-unv-access-control-systems">
          <strong>UNV Access Control Systems</strong>
        </Link>{" "}
        range covers a staff entrance, a server room door or a full office floor.
      </p>

      <h4>Is UNV video intercom suitable for villa entrance security?</h4>
      <p>
        In a villa compound the gate can sit twenty metres from the majlis. A video intercom
        shows you who is standing there before anyone walks out. See{" "}
        <Link href="/collections/intercom-systems-unv-video-intercom">
          <strong>UNV Video Intercom</strong>
        </Link>{" "}
        for door station and indoor monitor kits.
      </p>

      <h4>Which PoE switches are suitable for UNV CCTV systems?</h4>
      <p>
        Most UNV IP cameras take power through the network cable, so the switch does two jobs.
        Size your{" "}
        <Link href="/collections/networking-unv-poe-switches">
          <strong>UNV PoE Switches</strong>
        </Link>{" "}
        to the total camera wattage with headroom to spare. Cameras draw more once infrared
        switches on at dusk, and an undersized switch shows it by rebooting them at night.
      </p>

      <h3>Should Your Site Use UNV IP or Analogue Cameras?</h3>
      <p>
        Choose IP for a new installation with network cabling, and analogue when you are
        upgrading a site that already has coaxial cable in the walls. The deciding factor is the
        cable already on site. A new build lets you run network cable to every camera position.
        An existing building with working coax can keep it, so no walls are opened and no new
        cable is pulled.
      </p>
      <p>
        The model code tells you which family you are looking at. Codes beginning with IPC are
        IP cameras and pair with an NVR. UAC codes are analogue cameras, which record to a DVR,
        listed by UNV as XVR. The camera and the recorder must come from the same family, so the
        choice you make on the camera decides which recorder goes on the quote.
      </p>
      <p>
        Mixing the two up is an easy mistake on a long bill of quantities. A UAC camera ordered
        against an NVR, or an IPC camera ordered against an XVR, will not connect, and the error
        often surfaces only when the equipment arrives on site. Check the prefix on every line
        before approval.
      </p>

      <h3>How Do You Buy Uniview Products Online in Oman?</h3>
      <p>
        Buying UNV equipment from Secure Tech Oman works through quotation rather than a shopping
        cart. Open the product page for your model and click Request For Quote. Prices are not
        published online, so the quote you receive reflects the exact items and quantities you
        submit. Resellers and integrators can request wholesale pricing for larger orders, and
        the Muscat showroom is open to clients who want to see hardware first.
      </p>
      <ol>
        <li>Choose the model on its product page and click Request For Quote.</li>
        <li>Enter the items and quantities needed for the site.</li>
        <li>Match each model code on the quote against the project specification.</li>
        <li>Ask for stock to be confirmed for the full quantity before approving.</li>
      </ol>
      <p>
        Larger orders go through{" "}
        <Link href="/wholesale">
          <strong>wholesale pricing for resellers and integrators</strong>
        </Link>
        . Send your company details, model numbers, quantities and the date the site needs
        equipment.
      </p>

      <BrandSeoFaqs faqs={UNV_FAQS} />
    </BrandSeoSection>
  );
}
