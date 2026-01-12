import { useTheme } from "next-themes";
import { Toaster as Sonner, toast } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      position="top-right"
      richColors
      expand
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
          error: "group-[.toaster]:bg-status-critical group-[.toaster]:text-white group-[.toaster]:border-status-critical",
          warning: "group-[.toaster]:bg-status-warning group-[.toaster]:text-foreground group-[.toaster]:border-status-warning",
          success: "group-[.toaster]:bg-status-success group-[.toaster]:text-white group-[.toaster]:border-status-success",
        },
      }}
      {...props}
    />
  );
};

export { Toaster, toast };
