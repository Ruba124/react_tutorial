import { useState } from 'react';
import SidebarItem from './SidebarItem';

function App() {
  /**
   * 1. STATE MANAGEMENT (The "Brain")
   * We use the 'activeTab' variable to keep track of what the user is currently looking at.
   * This is like an 'Observable' object in Java. When we call 'setActiveTab', 
   * React detects the change and automatically "re-draws" the screen.
   */
  const [activeTab, setActiveTab] = useState('Courses');

  /**
   * 2. CSS-IN-JS (Styling Objects)
   * In React, we often store styles in JavaScript objects.
   * Note: We use camelCase (backgroundColor) instead of kebab-case (background-color).
   */
  const layoutStyle = {
    display: 'flex',       // Standard Flexbox: Puts Sidebar and Content side-by-side
    height: '100vh',       // Full Viewport Height: Prevents the page from being too short
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f4f4f4' // Light grey background for the main body
  };

  const sidebarStyle = {
    width: '250px',        // Fixed width for the menu
    backgroundColor: '#1a1a1a', // Professional dark theme
    display: 'flex',
    flexDirection: 'column', // Stack children (SidebarItems) vertically
    boxShadow: '2px 0 5px rgba(0,0,0,0.1)' // Soft shadow to separate from content
  };

  const contentStyle = {
    flex: 1,               // FLEX RULE: Take up all "remaining" horizontal space
    padding: '40px',       // Space inside the content area
    overflowY: 'auto'      // If content is long, let this section scroll (not the whole page)
  };

  return (
    <div style={layoutStyle}>
      
      {/* --- LEFT SIDEBAR PART --- */}
      <div style={sidebarStyle}>
        
        {/* Hub Header */}
        <div style={{ padding: '20px', color: '#ff4d4d', fontWeight: 'bold', fontSize: '20px' }}>
          STUDENT HUB
        </div>
        
       
        {['Courses', 'Results', 'Activities', 'Profile', 'Settings'].map((menu) => (
          <SidebarItem 
            key={menu}           // KEY: React needs a unique ID for every item in a loop
            label={menu}         // LABEL: Passing the text to the child tag
            isActive={activeTab === menu} // LOGIC: Sends 'true' if this menu matches our State
            onClick={() => setActiveTab(menu)} // CALLBACK: Tells the parent to change state on click
          />
        ))}
      </div>

      {/* --- RIGHT CONTENT PART --- */}
      <div style={contentStyle}>
        
        {/* Displaying the name of the current tab as a Header */}
        <h1>{activeTab}</h1>
        <hr />
        
        

        {/* --- Tab 1: Courses --- */}
        {activeTab === 'Courses' && (
          <div>
            <p>Welcome back! Here are your current modules for 2026:</p>
            <ul>
              {/* These hardcoded list items will be replaced by API data in Milestone 3 */}
              <li>Software Engineering II</li>
              <li>Discrete Mathematics</li>
              <li>Database Systems</li>
            </ul>
          </div>
        )}

        {/* --- Tab 2: Results --- */}
        {activeTab === 'Results' && (
          <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px' }}>
            <p>GPA: 3.8</p>
            <p>Last Exam: Data Structures - A</p>
          </div>
        )}

        {/* --- Tab 3: Activities --- */}
        {activeTab === 'Activities' && (
          <p>You have joined the <strong>Formula AI</strong> and <strong>WWE Viewing</strong> clubs.</p>
        )}

        {/* --- Tab 4: Profile --- */}
        {activeTab === 'Profile' && (
          <div>
            <p><strong>Name:</strong> Ruba</p>
            <p><strong>DOB:</strong> 1/2/2004</p>
            <p><strong>University:</strong> Ain Shams University</p>
          </div>
        )}

        {/* --- Tab 5: Settings --- */}
        {activeTab === 'Settings' && (
          <p>Change your password or notification preferences here.</p>
        )}
      </div>
    </div>
  );
}

export default App;
