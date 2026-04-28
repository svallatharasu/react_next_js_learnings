import './App.css';

import BasicProps from './componets/BasicProps.jsx';
// import RefProps from './componets/RefProps.jsx';
import ChildrenProps from './componets/ChildrenProps.jsx';
import ComplexProps from './componets/ComplexProps.jsx';
// import ThemeToggler from './componets/ThemeToggler.jsx';

function Navigation() {

  const sections = [
    { id: 'basic', label: 'Basic Props', icon: '📦' },
    { id: 'ref', label: 'ref Props', icon: '🔗' },
    { id: 'children', label: 'children Props', icon: '👶' },
    { id: 'complex', label: 'complex Props', icon: '🧩' },
    { id: 'theme', label: 'theme Props', icon: '🎨' },
  ];

  return (
  <nav className={'sticky top-0 z-50 shadow-md'}>
    <div>
      <div className={`flex items-center justify-center bg-gray-900 p-4`}>
        {sections.map((section) => (
          <button className={`px-4 py-2 rounded-lg bg-blue-500 text-white font-medium mx-2 my-2 hover:bg-blue-700`} key={section.id}>
            <span>{section.icon}</span>
            {section.label}
            </button>
          ))}
      </div>
    </div>
  </nav>
  );
}

function AppContent() {
  const isDark = true;
  return (
    <div className={`min-h-screen bg-gray-800`}>
      <Navigation/>
      <div className={`container mx-auto px-4 py-8 space-y-10`}>
        <header className={`text-center mb-12 transition-colors ${isDark? "text-white": "text-black"}`}>
          <h1 className="text-5xl font-bold mb-4">React props explained</h1>
        </header>
        <BasicProps />
        <ChildrenProps />
        <ComplexProps />
      </div>
    </div>
  )
}

function App() {
  return <AppContent />
}

export default App;
