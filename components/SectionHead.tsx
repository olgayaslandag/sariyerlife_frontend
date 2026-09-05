import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

interface Props {
  title: string;
  subtitle: string;
  linkLabel: string;
  linkHref: string;
}

export default function SectionHead({ title, subtitle, linkLabel, linkHref }: Props) {
  return (
    <div className="section-head">
      <div>
        <h2>
          <Link href={linkHref}>{title}</Link>
        </h2>
        <p>{subtitle}</p>
      </div>
      <Link href={linkHref}>
        {linkLabel}&nbsp; <FontAwesomeIcon icon={faArrowRight} />
      </Link>
    </div>
  );
}
