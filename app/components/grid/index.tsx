export const Grid = ({
  children,
  headings,
  columns,
}: {
  children: React.ReactNode;
  headings: string[];
  columns: string;
}) => {
  return (
    <div
      className="grid auto-rows-auto w-full divide-y divide-neutral-200 text-sm"
      style={{ gridTemplateColumns: columns }}
    >
      {headings && (
        <div className="grid grid-cols-subgrid col-span-4 py-4  px-4 m-0 gap-x-4">
          {headings.map((heading, index) => (
            <span key={`${heading}-${index}`} className="font-medium">
              {heading}
            </span>
          ))}
        </div>
      )}

      <div className="grid grid-cols-subgrid col-span-4 py-4 rounded px-4 m-0 gap-y-6 gap-x-4 text-neutral-600">
        {children}
      </div>
    </div>
  );
};
