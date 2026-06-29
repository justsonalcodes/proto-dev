import { HeroRoleOwnerAvatar } from "@/components/icons/HeroRoleOwnerAvatar";
import { HeroRoleButton } from "./HeroRoleButton";

type Props = {
  title: string;
  subtitle: string;
  ariaLabel: string;
  href?: string;
  onClick?: () => void;
  className?: string;
};

export function OwnerSeeksWorkersButton({
  title,
  subtitle,
  ariaLabel,
  href = "/owner",
  onClick,
  className,
}: Props) {
  return (
    <HeroRoleButton
      title={title}
      subtitle={subtitle}
      ariaLabel={ariaLabel}
      pointerSide="left"
      align="end"
      avatar={<HeroRoleOwnerAvatar />}
      href={onClick ? undefined : href}
      onClick={onClick}
      className={className}
    />
  );
}
