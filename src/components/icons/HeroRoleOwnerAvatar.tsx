type Props = {
  className?: string;
};

export function HeroRoleOwnerAvatar({ className = "" }: Props) {
  return (
    <img
      src="/images/hero-role-avatar-owner.svg"
      alt=""
      width={108}
      height={108}
      aria-hidden
      className={className}
    />
  );
}
