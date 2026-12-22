import Link from "next/link";
import { BrandSeoFaqs, BrandSeoSection, type BrandSeoFaq } from "@/components/brand/brand-seo-section";

// SEO copy for /brands/seagate, rendered on the server below the product grid. The wording
// is the supplied copy, kept as written; only the heading levels moved down one step
// because the grid already renders the page's <h1> (the brand name).

const SEAGATE_FAQS: BrandSeoFaq[] = [
  {
    question: "Which Seagate hard drive is best for CCTV?",
    answer:
      "A surveillance drive such as SkyHawk, because it is built for continuous recording. Match the capacity to your camera count and storage days.",
  },
  {
    question: "What is the difference between SkyHawk, IronWolf and Exos?",
    answer:
      "SkyHawk is for CCTV recording, IronWolf is for NAS storage boxes, and Exos is for servers and enterprise storage.",
  },
  {
    question: "Where can I buy Seagate hard drives in Oman?",
    answer: (
      <>
        Secure Tech Oman is a Seagate supplier in Oman. Request a quote for single, bulk or
        project orders on the <Link href="/contact">Contact Us</Link> page.
      </>
    ),
  },
  {
    question: "How do I check if a Seagate drive is original?",
    answer:
      "Buy from an authorised dealer, then check the drive's serial number on the Seagate website. Check that the packaging is sealed.",
  },
  {
    question: "What warranty comes with Seagate hard drives?",
    answer:
      "Warranty length varies by model. Ask Secure Tech Oman to confirm the period, and the Seagate hard disk price in Oman, in your quote.",
  },
  {
    question: "Can resellers get trade prices on Seagate drives?",
    answer:
      "Yes. As a Seagate distributor in Oman, Secure Tech Oman quotes bulk pricing for resellers and wholesalers on request.",
  },
];

export function SeagateBrandContent() {
  return (
    <BrandSeoSection title="Looking for a Seagate Supplier in Oman? Match the Drive to the Job First">
      <p>
        A CCTV system stops recording after a few weeks because the drives were built for a
        desktop and not for recording day and night. A storage server runs out of space because
        nobody planned the capacity. Wrong drives cause that kind of failure, and they are costly
        to replace once the system is live. <Link href="/">Secure Tech Oman</Link> is a Seagate
        supplier in Oman, so contractors, integrators and IT teams can choose the right drive for
        each job and order it on one quote.
      </p>

      <h3>How do you choose the right drive for your project?</h3>
      <p>
        Match the drive to the job first, then work out the capacity. A drive that suits a
        desktop PC will struggle in a recorder that writes video all day, and a drive that is too
        small fills up long before you planned. Getting both right before you order saves a
        replacement later, once the system is live and running. These points cover most orders.
      </p>
      <ul>
        <li>
          <strong>Check the device:</strong> Confirm the connection type and how many drive bays
          your recorder, NAS box, server or PC has.
        </li>
        <li>
          <strong>Pick the drive type for the job:</strong> Use a surveillance drive for CCTV, a
          NAS drive for shared storage and an enterprise drive for servers.
        </li>
        <li>
          <strong>Plan the capacity:</strong> For CCTV, count the cameras and the days of footage
          you need. For files, add room to grow.
        </li>
        <li>
          <strong>Count the drives:</strong> Recorders and storage boxes often take several,
          which changes the total.
        </li>
        <li>
          <strong>Ask for the drive to be confirmed:</strong> Send the details with your request
          so the quote matches your project.
        </li>
      </ul>

      <h3>What does Secure Tech Oman supply from the Seagate range?</h3>
      <p>
        Most storage jobs need the same few things, a drive that suits the device, enough space
        for the job and room to add more later. Secure Tech Oman is a Seagate supplier in Oman
        that supplies all three, and every{" "}
        <Link href="/brands/seagate">Seagate hard drive Oman</Link> buyers ask for sits on one
        page, so you can build your order without searching across sellers.
      </p>

      <h4>Hard drives</h4>
      <p>
        A hard drive stores your data on spinning disks, and each type is built for a different
        job. Secure Tech Oman supplies Seagate hard drives in the types below.
      </p>
      <p>
        <strong>Surveillance hard drives:</strong>{" "}
        <Link href="/collections/storage-seagate-surveillance-hard-drives">
          Seagate surveillance hard drives
        </Link>{" "}
        are made for CCTV recorders that write video all day. They suit shops, hotels, schools,
        warehouses and any site with several cameras.
      </p>
      <p>
        <strong>NAS drives:</strong>{" "}
        <Link href="/collections/storage-seagate-nas-drives">Seagate NAS drives</Link> are made
        for network storage boxes that stay switched on and are used by many people at once.
        Offices use them for shared files and backups.
      </p>
      <p>
        <strong>Enterprise storage:</strong>{" "}
        <Link href="/collections/storage-seagate-enterprise-storage">
          Seagate enterprise storage
        </Link>{" "}
        is for servers and large storage systems that run all the time and hold business data.
        Choose it when downtime costs money.
      </p>
      <p>
        <strong>Internal hard drives:</strong>{" "}
        <Link href="/collections/storage-seagate-internal-hard-drives">
          Seagate internal hard drives
        </Link>{" "}
        go inside desktop computers to add or replace storage. They suit office PCs and
        workstations.
      </p>
      <p>
        <strong>External hard drives:</strong>{" "}
        <Link href="/collections/storage-seagate-external-hard-drives">
          Seagate external hard drives
        </Link>{" "}
        plug in by cable and need no installation. Teams use them for backups and for moving
        large files between sites.
      </p>

      <h4>Solid state drives</h4>
      <p>
        A solid state drive has no moving parts, so it opens files and starts systems faster than
        a hard drive.
      </p>
      <p>
        <strong>SATA SSDs:</strong>{" "}
        <Link href="/collections/storage-seagate-sata-ssds">Seagate SATA SSDs</Link> are a simple
        upgrade for older computers and servers. They fit the same connection as a standard hard
        drive.
      </p>
      <p>
        <strong>NVMe SSDs:</strong>{" "}
        <Link href="/collections/storage-seagate-nvme-ssds">Seagate NVMe SSDs</Link> are the
        faster type, for workstations and systems that move large amounts of data. Check that
        your computer has the right slot before you order.
      </p>

      <h3>Ready to Order Seagate Drives for Your Project?</h3>
      <p>
        Buying storage goes smoothly when every drive comes from one supplier and fits the job.
        Secure Tech Oman is a Seagate supplier in Oman for contractors, integrators, resellers
        and company IT teams, and it supplies the full range of Seagate drives on one quote.
      </p>
      <p>
        Your next step is simple. Send us the device each drive goes into, the capacity you need
        and the number of drives. If you are still choosing, tell us how many cameras record and
        for how many days, and we will suggest the right type. Buyers who need a Seagate hard
        drive Oman quote can ask for bulk or <Link href="/wholesale">wholesale pricing</Link> in
        the same request.
      </p>
      <p>
        As a Seagate distributor in Oman, we also answer questions about the Seagate hard disk
        price in Oman for larger orders. You can visit the <Link href="/showroom">showroom</Link>{" "}
        to see products first, or book a consultation before you commit to a large order.{" "}
        <Link href="/contact">Request your Seagate quote from Secure Tech Oman</Link> today and
        get a clear quote you can compare with any other.
      </p>

      <BrandSeoFaqs faqs={SEAGATE_FAQS} />
    </BrandSeoSection>
  );
}
