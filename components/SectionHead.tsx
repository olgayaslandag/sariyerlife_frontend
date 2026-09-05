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
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      <Link className="section-more" href={linkHref}>
        {linkLabel}&nbsp; <FontAwesomeIcon icon={faArrowRight} />
      </Link>
    </div>
  );
}
