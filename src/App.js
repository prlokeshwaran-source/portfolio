import { useEffect, useState } from 'react';
import HomePage from './pages/HomePage';
import ProjectDetailsPage from './pages/ProjectDetailsPage';
import './styles/App.css';

function App() {
  const [route, setRoute] = useState(window.location.hash);

  useEffect(() => {
    const syncRoute = () => setRoute(window.location.hash);
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  useEffect(() => {
    if (route.startsWith('#project/')) return;
    const targetId = route.slice(1);
    if (targetId) document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
  }, [route]);

  const openProject = (projectId) => {
    window.location.hash = `project/${projectId}`;
    window.scrollTo(0, 0);
  };

  const projectId = route.startsWith('#project/') ? route.slice('#project/'.length) : null;

  return <div className="App">
    {projectId ? <ProjectDetailsPage projectId={projectId} /> : <HomePage onOpenProject={openProject} />}
  </div>;
}

export default App;
