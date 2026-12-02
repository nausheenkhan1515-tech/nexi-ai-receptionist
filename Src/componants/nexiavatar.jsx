export default function NexiAvatar({ size = 90 }) {
  return (
    <div
      className="relative rounded-3xl nexi-gradient grid place-items-center animate-float"
      style={{ width: size, height: size }}
    >
      <div className="absolute inset-0 rounded-3xl blur-xl bg-nexi-violet/40" />
      <div className="relative bg-nexi-bg/85 rounded-2xl w-[72%] h-[72%] grid place-items-center">
        <div className="flex gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-nexi-mint animate-pulse" />
          <span className="w-2.5 h-2.5 rounded-full bg-nexi-violet animate-pulse" />
        </div>
      </div>
    </div>
  );
}