import Link from "next/link";
import {
  BrandSeoFaqs,
  BrandSeoSection,
  BrandSeoTable,
  type BrandSeoFaq,
} from "@/components/brand/brand-seo-section";

// SEO copy for /brands/toshiba, rendered on the server below the product grid. The wording
// is the supplied copy, kept as written; only the heading levels moved down one step
// because the grid already renders the page's <h1> (the brand name).

const DRIVE_CHOICE_ROWS = [
  [
    "Check the device",
    "Confirm the connection type and how many drive bays your recorder, server or PC has.",
  ],
  [
    "Pick the drive type for the job",
    "Use a surveillance drive for CCTV, an enterprise drive for servers and an internal drive for PCs.",
  ],
  [
    "Plan the capacity",
    "For CCTV, count the cameras and the days of footage you need. For files, add room to grow.",
  ],
  ["Count the drives", "Recorders and servers often take several, which changes the total."],
  [
    "Choose the right format for backups",
    "A Toshiba external hard disk Oman buyer should check the connection port and the capacity.",
  ],
  [
    "Send the details",
    "Ask us. Secure Tech Oman is a Toshiba hard drive supplier in Oman and can confirm the drive against your device before you order.",
  ],
];

const TOSHIBA_FAQS: BrandSeoFaq[] = [
  {
    question: "Which Toshiba hard disk is best for CCTV?",
    answer:
      "A surveillance drive, because it is built for continuous recording. Match the capacity to your camera count and the days of footage you keep.",
  },
  {
    question: "Where can I buy Toshiba hard disks in Oman?",
    answer: (
      <>
        Secure Tech Oman is a Toshiba distributor in Oman. Request a quote for single, bulk or
        project orders on the <Link href="/contact">Contact Us</Link> page.
      </>
    ),
  },
  {
    question: "How do I check if a Toshiba hard disk is original?",
    answer:
      "Buy from an authorised dealer and ask for the drive's serial number to be checked with Toshiba. Check that the packaging is sealed.",
  },
  {
    question: "What warranty comes with Toshiba hard drives?",
    answer:
      "Warranty length varies by model. Ask Secure Tech Oman to confirm the period, and the Toshiba hard drive price in Oman, in your quote.",
  },
  {
    question: "Can resellers get trade prices on Toshiba drives?",
    answer:
      "Yes. As a Toshiba hard drive supplier in Oman, Secure Tech Oman quotes bulk pricing for resellers and wholesalers on request.",
  },
];

export function ToshibaBrandContent() {
  return (
    <BrandSeoSection title="Choosing a Toshiba Distributor in Oman for Your Storage Project">
      <p>
        A CCTV system stops recording after a few weeks because the drives were built for a
        desktop and not for recording day and night. A storage server runs out of space because
        nobody planned the capacity. Wrong drives cause that kind of failure, and they are costly
        to replace once the system is live.
      </p>
      <p>
        For contractors, the problem shows up at handover, when footage is missing or the
        recorder reports a drive error. For IT teams, it shows up later as slow file access and
        failed backups. Procurement teams then have to compare quotes that list different drives,
        capacities and quantities, with no clear way to tell which one fits the job.
      </p>
      <p>
        <Link href="/">Secure Tech Oman</Link> is a Toshiba distributor in Oman, so contractors,
        integrators and IT teams can choose the right drive for each job and order it on one
        quote. As a Toshiba hard drive supplier in Oman, it lists the full range of Toshiba
        drives, from surveillance and enterprise drives to internal and external drives, and it
        supplies business IT hardware beyond storage when a project needs more.
      </p>

      <h3>How do you choose the right drive for your project?</h3>
      <p>
        Match the drive to the job first, then work out the capacity. A drive that suits a
        desktop PC will struggle in a recorder that writes video all day, and a drive that is too
        small fills up long before you planned. Getting both right before you order saves a
        replacement later. The table below covers most orders.
      </p>
      <BrandSeoTable
        label="How to choose the right Toshiba drive"
        columns={["Step", "What to check"]}
        rows={DRIVE_CHOICE_ROWS}
      />

      <h3>What does Secure Tech Oman supply from the Toshiba range?</h3>
      <p>
        Most storage jobs need the same few things, a drive that suits the device, enough space
        for the job and room to add more later. Secure Tech Oman is a Toshiba distributor in Oman
        that supplies all three, and every <Link href="/brands/toshiba">Toshiba hard disk Oman</Link>{" "}
        buyer asks for sits on one page, so you can build your order without searching across
        sellers.
      </p>
      <p>
        <strong>Hard drives:</strong> A hard drive stores your data on spinning disks, and each
        type is built for a different job. Secure Tech Oman supplies Toshiba hard drives in the
        types below.
      </p>
      <p>
        <strong>Surveillance hard drives:</strong>{" "}
        <Link href="/collections/storage-toshiba-surveillance-hard-drives">
          Toshiba surveillance hard drives
        </Link>{" "}
        are made for CCTV recorders that write video all day. They suit shops, hotels, schools,
        warehouses and any site with several cameras.
      </p>
      <p>
        <strong>Enterprise storage:</strong>{" "}
        <Link href="/collections/storage-toshiba-enterprise-storage">
          Toshiba enterprise storage
        </Link>{" "}
        is for servers and large storage systems that run all the time and hold business data.
        Choose it when downtime costs money.
      </p>
      <p>
        <strong>Internal hard drives:</strong>{" "}
        <Link href="/collections/storage-toshiba-internal-hard-drives">
          Toshiba internal hard drives
        </Link>{" "}
        go inside desktop computers to add or replace storage. They suit office PCs and
        workstations.
      </p>
      <p>
        <strong>External hard drives:</strong>{" "}
        <Link href="/collections/storage-toshiba-external-hard-drives">
          Toshiba external hard drives
        </Link>{" "}
        plug in by cable and need no installation. A Toshiba external hard disk Oman order suits
        teams that back up often or move large files between sites.
      </p>
      <p>
        Prices are not shown on the website, so the Toshiba hard drive price in Oman depends on
        the model, capacity and quantity you ask for. If you are comparing a Toshiba hard disk
        Oman quote, ask for the drive type first and the capacity second.
      </p>

      <h3>What Should You Send Us to Get a Toshiba Quote?</h3>
      <p>
        A good storage order starts with three facts about your project. First, the device the
        drive goes into, whether that is a recorder, a server or a PC. Second, the space you
        need, or how many cameras record and for how many days. Third, the number of drives.
      </p>
      <p>
        That is enough for Secure Tech Oman, a Toshiba distributor in Oman, to match the right
        drive type and quantity and return a quote you can compare line by line with any other.
        Anyone looking for a Toshiba hard disk Oman quote, for a single site or a bulk order, can
        send the same details, and resellers can ask for{" "}
        <Link href="/wholesale">wholesale pricing</Link> in the same message or visit our{" "}
        <Link href="/showroom">showroom</Link>.
      </p>

      <BrandSeoFaqs faqs={TOSHIBA_FAQS} />
    </BrandSeoSection>
  );
}
