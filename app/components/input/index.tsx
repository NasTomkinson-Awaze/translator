import { Icon } from "../icon";
export const Input = ({
  type,
  label,
  defaultValue,
  disabled,
  icon,
  onChange,
  className,
}) => {
  return (
    <div className={`flex flex-col justify-center w-full`}>
      {label && <label> {label} </label>}
      <div
        className={`flex flex-row justify-start items-center rounded border ${
          className ? className : " border-neutral-200"
        } `}
      >
        {icon && <Icon name={icon} className="px-2 w-8 h-auto aspect-square" />}
        <input
          type={type}
          defaultValue={defaultValue}
          disabled={disabled}
          onChange={onChange}
          className="p-2 border-l border-neutral-200 w-full"
        />
      </div>
    </div>
  );
};
