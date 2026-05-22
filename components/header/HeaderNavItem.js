export default function HeaderNavItem({ item }) {
  return (
    <div className={`channel-menu ${item.kind || "link"} ${item.children ? "has-children" : ""}`}>
      <a href={item.href} className={`channel-item ${item.kind || "link"}`}>
        <span>{item.label}</span>
      </a>
      {item.children ? (
        <div className="channel-dropdown">
          {item.children.map((child) => (
            <div className="channel-dropdown-group" key={child.label}>
              <a href={child.href} className={`channel-dropdown-title ${child.children ? "has-children" : ""}`}>
                <span>{child.label}</span>
              </a>
              {child.children ? (
                <div className="channel-dropdown-panel">
                  {child.children.map((grandchild) => (
                    <a href={grandchild.href} key={grandchild.label} className="channel-dropdown-link">
                      {grandchild.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
