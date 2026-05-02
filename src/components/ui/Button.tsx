import { cn } from "@/lib/utils";

type ButtonVariant = "dark" | "ghost" | "whatsapp" | "rose";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  as?: "button" | "a";
  href?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  dark:
    "bg-brand-ink text-white border-brand-ink hover:bg-brand-rose hover:-translate-y-px",
  ghost:
    "bg-transparent text-brand-ink border-brand-ink hover:bg-brand-ink hover:text-white",
  whatsapp:
    "bg-brand-whatsapp text-white border-brand-whatsapp hover:bg-brand-whatsapp-2 hover:-translate-y-px",
  rose:
    "bg-brand-rose text-white border-brand-rose hover:opacity-90 hover:-translate-y-px",
};

export default function Button({
  variant = "dark",
  className,
  children,
  as = "button",
  href,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-3 px-7 py-4 rounded-full text-[13px] tracking-widest uppercase font-semibold cursor-pointer border transition-all duration-200 select-none";

  const classes = cn(base, variantClasses[variant], className);

  if (as === "a" && href) {
    return (
      <a href={href} className={classes}>
        {children}
        <span className="inline-block [transform:scaleX(-1)] transition-transform duration-200 group-hover:[-translate-x-[3px]]">
          →
        </span>
      </a>
    );
  }

  return (
    <button className={cn(classes, "group")} {...props}>
      {children}
    </button>
  );
}
