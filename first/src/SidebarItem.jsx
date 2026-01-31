// SidebarItem.jsx
// This component represents a single horizontal element in our sidebar
function SidebarItem({ label, isActive, onClick }) {
  const itemStyle = {
    padding: '15px 20px',
    cursor: 'pointer',
    // Logic: If this item is active, give it a red background (university theme)
    backgroundColor: isActive ? '#ff4d4d' : 'transparent',
    color: 'white',
    transition: '0.3s',
    borderBottom: '1px solid #333',
    fontWeight: isActive ? 'bold' : 'normal',
  };

  return (
    <div 
      style={itemStyle} 
      onClick={onClick}
      // Simple hover effect using JavaScript events
      onMouseEnter={(e) => !isActive && (e.currentTarget.style.backgroundColor = '#444')}
      onMouseLeave={(e) => !isActive && (e.currentTarget.style.backgroundColor = 'transparent')}
    >
      {label}
    </div>
  );
}

export default SidebarItem;