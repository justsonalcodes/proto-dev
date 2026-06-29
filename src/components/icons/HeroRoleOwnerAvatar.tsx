type Props = {
  className?: string;
};

export function HeroRoleOwnerAvatar({ className = "" }: Props) {
  return (
    <img
      src="/images/hero-role-avatar-owner.svg"
      alt=""
      aria-hidden
      className={className}
    />
  );
}
