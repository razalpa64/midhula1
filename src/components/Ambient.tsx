/** Fixed ambient backdrop: drifting caustic light and film grain. */
export function Ambient() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-abyss">
      <div
        className="caustic-a absolute -left-[12%] -top-[22%] h-[72vh] w-[72vw] rounded-full bg-aqua/[0.13] blur-[120px]"
      />
      <div
        className="caustic-b absolute -right-[14%] top-[28%] h-[62vh] w-[62vw] rounded-full bg-lagoon/[0.22] blur-[150px]"
      />
      <div className="grain-bg absolute -inset-1/2 opacity-[0.06]" />
    </div>
  );
}
