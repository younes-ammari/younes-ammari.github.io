import { cn } from "@/lib/utils";

/** Shows HTML made from our own Markdown files in content/ */
export default function Markdown({ html, className }: { html?: string; className?: string }) {
  if (!html) return null;
  return <div className={cn("markdown", className)} dangerouslySetInnerHTML={{ __html: html }} />;
}
