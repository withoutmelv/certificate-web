import clsx from "clsx";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: "primary" | "secondary" | "danger";
};

export function Button({ className, tone = "primary", ...props }: ButtonProps) {
  return (
    <button className={clsx("button", `button--${tone}`, className)} {...props} />
  );
}
