import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
         {linkLabel}&nbsp; <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </div>
  );
}
