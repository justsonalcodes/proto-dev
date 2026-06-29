type Props = {
  className?: string;
};

export function HeroRoleHelperAvatar({ className = "" }: Props) {
  return (
    <img
      src="/images/hero-role-avatar-helper.svg"
      alt=""
      aria-hidden
      className={className}
    />
  );
}
