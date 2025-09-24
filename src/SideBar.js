function SideBar() {
   return (
    <aside className="w-1/4 bg-gray-200 p-4">
      <h3 className="font-semibold">Menu</h3>
      <ul className="space-y-2">
        <li><a href="/about">About</a></li>
        <li><a href="/project">Projects</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </aside>
  );
}
export default SideBar;
