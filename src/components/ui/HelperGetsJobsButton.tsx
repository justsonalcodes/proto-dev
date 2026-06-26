import { HeroRoleHelperAvatar } from "@/components/icons/HeroRoleHelperAvatar";
import { HeroRoleButton } from "./HeroRoleButton";

type Props = {
  title: string;
  subtitle: string;
  ariaLabel: string;
  href?: string;
  onClick?: () => void;
  className?: string;
};

export function HelperGetsJobsButton({
  title,
  subtitle,
  ariaLabel,
  href = "#download",
  onClick,
  className,
}: Props) {
  return (
    <HeroRoleButton
      title={title}
      subtitle={subtitle}
      ariaLabel={ariaLabel}
      pointerSide="right"
      avatar={<HeroRoleHelperAvatar />}
      href={onClick ? undefined : href}
      onClick={onClick}
      className={className}
    />
  );
}
