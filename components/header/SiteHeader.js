import HeaderBrandStrip from "./HeaderBrandStrip";
import HeaderNavItem from "./HeaderNavItem";

export default function SiteHeader({ brandTiles, brandStripLabel, navItems }) {
  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <a className="brand" href="/" aria-label="AMS home">
          AMS
        </a>
        <nav className="channel-nav">
          {navItems.map((item) => (
            <HeaderNavItem key={item.label} item={item} />
          ))}
        </nav>
        <div className="topbar-tools">
          <button type="button" className="topbar-icon" aria-label="Search" />
          <button type="button" className="topbar-icon" aria-label="Settings" />
          <button type="button" className="topbar-avatar" aria-label="Profile" />
          <button type="button" className="topbar-icon topbar-icon-chevron" aria-label="Account menu" />
        </div>
      </div>
      <HeaderBrandStrip items={brandTiles} label={brandStripLabel} />
    </header>
  );
}
