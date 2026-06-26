type Props = {
  className?: string;
};

export function HeroRoleHelperAvatar({ className = "" }: Props) {
  return (
    <img
      src="/images/hero-role-avatar-helper.svg"
      alt=""
      width={108}
      height={108}
      aria-hidden
      className={className}
    />
  );
}
