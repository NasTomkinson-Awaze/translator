import { Icon as Iconify } from "@iconify/react";

export const Icon = ({
  name,
  className,
}: {
  name: string;
  className?: string;
}) => {
  return (
    <Iconify icon={name} className={`${className ? className : "w-6 h-6"}`} />
  );
};
