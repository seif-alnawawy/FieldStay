import SideNavigation from "./SideNavigation";

export default function SideBar() {
  return (
    <aside className="h-screen w-56 px-4 py-5 flex flex-col gap-6.75">
      <h1>Fieldstay</h1>
      <SideNavigation />
    </aside>
  );
}
