export const Timeline = ({
  as: Heading = "h3",
  title,
  rows,
}: {
  as?: "h2" | "h3";
  title: string;
  rows: { place: string; role: string; period: string; text?: string }[];
}) => (
  <div>
    <Heading className="text-2xl font-semibold">{title}</Heading>
    <ul className="mt-4 divide-y border-y">
      {rows.map((r) => (
        <li
          key={r.place}
          className="grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:gap-x-6"
        >
          <p className="font-medium">{r.place}</p>
          <p className="text-sm text-muted-foreground sm:text-right">
            {r.period}
          </p>
          <p className="text-muted-foreground sm:col-span-2">
            {r.role}
            {r.text && `. ${r.text}`}
          </p>
        </li>
      ))}
    </ul>
  </div>
);
