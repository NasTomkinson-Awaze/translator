import { Icon } from "../icon";
export const Input = ({
  type,
  label,
  defaultValue,
  disabled,
  icon,
  onChange,
  className,
  placeholder,
  ...rest
}) => {
  return (
    <div className={`flex flex-col justify-center w-full`}>
      {label && <label className={`text-sm font-medium mb-1`}> {label} </label>}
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
          placeholder={placeholder}
          className="p-2 border-l border-neutral-200 w-full"
          {...rest}
        />
      </div>
    </div>
  );
};
