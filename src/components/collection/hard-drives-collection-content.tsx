import Link from "next/link";
import {
  BrandSeoFaqs,
  BrandSeoSection,
  type BrandSeoFaq,
} from "@/components/brand/brand-seo-section";

// SEO copy for /collections/hard-drives, rendered on the server below the product grid with
// the same building blocks as the brand pages. The wording is the supplied copy, kept as
// written. Heading levels moved down one step because the grid already renders the page's
// <h1> ("Hard Drives"). Body paragraphs that the source document had styled as headings are
// rendered as paragraphs, so the outline only holds real headings.

const HARD_DRIVE_FAQS: BrandSeoFaq[] = [
  {
    question: "Which hard drive is best for CCTV recording?",
    answer:
      "A surveillance drive such as WD Purple Pro, Seagate SkyHawk or Toshiba S300. They are built for continuous recording from many cameras.",
  },
  {
    question: "What is the difference between WD Purple, WD Red and WD Black?",
    answer:
      "Purple suits CCTV recorders, Red suits NAS units, and Black suits fast desktop and gaming use. Each is tuned for a different workload.",
  },
  {
    question: "Is Seagate IronWolf good for NAS?",
    answer:
      "Yes. IronWolf is made for NAS enclosures that run all day, and it works well in multi-bay home and small office units.",
  },
  {
    question: "Can I use a normal hard disk for CCTV?",
    answer:
      "It will record, but desktop drives are not built for 24/7 writing, so they wear faster and can drop frames.",
  },
  {
    question: "Where can I buy hard drives in bulk in Oman?",
    answer:
      "Request a quote from Secure Tech Oman, the hard drive distributor in Oman for installers, resellers and project orders.",
  },
  {
    question: "Are your hard drives original, with a warranty?",
    answer:
      "Each drive is listed by manufacturer model number. Warranty varies by brand and range, so confirm the period for your model when quoting.",
  },
];

export function HardDrivesCollectionContent() {
  return (
    <BrandSeoSection title="Which Hard Drive Does Your CCTV, NAS or Server Need in Oman?">
      <p>
        The break-in happens at night, you open the CCTV recorder the next morning, and the
        footage stops six hours early because the wrong driver gave up. A NAS that crawls and a
        server drive that dies young start the same way. <Link href="/">Secure Tech Oman</Link> is
        the best hard disk supplier in Oman for installers, resellers and businesses that want
        the right drive the first time. As a hard drive distributor in Oman, we list WD Purple,
        Seagate SkyHawk and Toshiba hard disks in Oman, plus internal and external hard drives in
        Oman, with hard disk price in Oman quoted on request.
      </p>

      <h3>Which Hard Drive Is Right for Your Storage Requirements?</h3>
      <p>
        The right drive depends on what the system does all day, not only on capacity. A
        recorder, a NAS and a server each put a different load on a drive, and a drive built for
        one often struggles in another. Find your setup below, then check the capacity and
        compatibility notes before you order.
      </p>

      <h4>CCTV and NVR Recording</h4>
      <p>
        A recorder writes video every hour of the day, so it needs a surveillance drive.{" "}
        <Link href="/brands/western-digital">WD Purple Pro surveillance hard drives</Link>,
        Seagate SkyHawk and Toshiba S300 are built for that constant load from many cameras. A
        small system runs fine on 2TB to 4TB, while a larger NVR should start at 8TB.
      </p>

      <h4>NAS Storage</h4>
      <p>
        A NAS shares files across several bays and users, and the{" "}
        <Link href="/brands/seagate">Seagate IronWolf NAS hard drive</Link> is made for that job.
        We list it in 14TB, which gives a small office room for shared folders, backups and
        project files on one unit. Unlike a desktop drive, a NAS drive stays spinning all day
        while several people read and write at once. Fit matching drives in every bay so one
        slower unit does not set the pace for the rest. Before you buy, check your NAS maker&apos;s
        compatibility list for the model and the largest drive each bay accepts.
      </p>

      <h4>Servers and Storage Arrays</h4>
      <p>
        Servers read and write around the clock, so they need enterprise drives. Seagate Exos, WD
        Ultrastar HC320 and the{" "}
        <Link href="/brands/toshiba">Toshiba MG11 enterprise hard drive</Link> cover 8TB to 22TB.
        These drives are built for data centre style workloads, with heavier duty cycles than a
        surveillance or desktop drive. Pick the 8TB and 14TB models when you want many bays
        filled for redundancy, and the 20TB and 22TB models when bays are limited and the data
        keeps growing. Check the interface your server or array expects before ordering.
      </p>

      <h3>What Hard Drive Brands Can You Buy from Secure Tech Oman?</h3>
      <p>
        Our range comes from three brands, Seagate, Western Digital and Toshiba. Each one below
        lists the families we carry, their capacities and the job they suit, so you can match a
        model to your recorder, NAS or server before you request a quote.
      </p>

      <h4>Seagate</h4>
      <p>
        SkyHawk comes in 8TB, 20TB and 22TB for CCTV, so one drive can hold weeks of footage from
        several cameras. IronWolf is listed at 14TB for NAS, and Exos at 8TB and 20TB for
        servers. Use SkyHawk in recorders, IronWolf in shared office storage and Exos in server
        racks, and avoid swapping them between jobs. Browse our{" "}
        <Link href="/brands/seagate">Seagate surveillance hard drives</Link> for the full list.
      </p>

      <h4>Western Digital</h4>
      <p>
        Purple Pro is listed in 8TB and 24TB for recorders, so you can step up from a modest NVR
        to a high-capacity one without changing family. Ultrastar HC320 comes in 8TB and 14TB for
        servers and storage arrays. If you already run WD Purple drives in a recorder, staying
        with the same family keeps later replacements simple. See our{" "}
        <Link href="/brands/western-digital">WD surveillance hard drives</Link>.
      </p>

      <h4>Toshiba</h4>
      <p>
        S300 (4TB) and DT02-V (2TB) suit smaller CCTV systems, and MG11 (22TB) suits
        high-capacity server bays. A <Link href="/brands/toshiba">Toshiba hard drive</Link> is
        often the simplest swap when one drive in an older recorder fails.
      </p>

      <h3>Bulk Hard Drive Supply for IT Projects in Oman</h3>
      <p>
        As a hard drive distributor in Oman, we supply installers, resellers and system
        integrators with wholesale pricing and request-for-quote support on bulk and project
        orders. Ordering a whole project together keeps drive models identical across recorders,
        which helps when you swap a failed drive later, and it makes the best hard disk supplier
        in Oman easy to judge, since you compare hard drive price in Oman line by line. Send the
        model numbers, quantities and recorder or NAS details in one request and we quote the
        full list together, so your team does not chase several suppliers for one site. Our{" "}
        <Link href="/">IT hardware supplier in Muscat</Link> page lists the wider range if the
        project also needs cameras or networking.
      </p>

      <h3>How to Choose the Best Hard Disk Supplier in Oman</h3>
      <p>
        The best hard disk supplier in Oman should give you an exact model number, so you can
        check it against the manufacturer&apos;s spec sheet before paying. Hard disks in Oman
        carry warranty terms that differ between brands and ranges, so it should state the period
        for your model. It should also give a clear hard disk price in Oman for the quantity you
        need. <Link href="/contact">Contact us</Link> on +968 9607 9052 or at
        sales@securetechoman.com for a quote.
      </p>

      <BrandSeoFaqs faqs={HARD_DRIVE_FAQS} />
    </BrandSeoSection>
  );
}
