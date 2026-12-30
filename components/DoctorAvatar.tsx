export default function DoctorAvatar({ name, image, size = 72 }: { name: string; image?: string; size?: number }) {
  const style = { width: size, height: size, fontSize: size / 2.5 };

  return image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={image} alt={name} referrerPolicy="no-referrer" style={style} className="shrink-0 rounded-2xl object-cover" />
  ) : (
    <span style={style} className="flex shrink-0 items-center justify-center rounded-2xl bg-mint font-display font-bold text-med">
      {name.replace(/^Dr\.?\s*/i, "").charAt(0).toUpperCase()}
    </span>
  );
}