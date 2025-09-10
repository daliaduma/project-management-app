import ProjectsSidebar from "./components/ProjectsSidebar";
import NewProject from "./components/NewProject";
import NoProjectSelected from "./components/NoProjectSelected";
import {useState} from "react";
import SelectedProjects from "./components/SelectedProjects";

function App() {
	const [projectsState, setProjectsState] = useState({
		selectedProjectId: undefined,
		projects: [],
		tasks: []
	});

	const handleAddTask = (text) => {
		setProjectsState(prevState => {
			const taskId = Math.random()
			const newTask = { text, id: taskId, projectId: prevState.selectedProjectId };
			return {
				...prevState,
				tasks: [...prevState.tasks, newTask]
			}
		});
	};

	const handleDeleteTask = (id) => {
		setProjectsState(prevState => {
			return {
				...prevState,
				tasks: prevState.tasks.filter(t => t.id !== id)
			}
		});
	};

	const handleStartAddProject = () => {
		setProjectsState(prevState => {
			return {
				...prevState,
				selectedProjectId: null,
			}
		})
	}


	const handleAddProject = (projectData) => {
		const projectId = Math.random()
		const newProject = { ...projectData, id: projectId };

		setProjectsState(prevState => {
			return {
				...prevState,
				selectedProjectId: undefined,
				projects: [...prevState.projects, newProject]
			}
		});
	}

	const handleSelectProject = (id) => {
		setProjectsState(prevState => {
			return {
				...prevState,
				selectedProjectId: id,
			}
		});
	}

	const handleCancelAppProject = () => {
		setProjectsState(prevState => {
			return {
				...prevState,
				selectedProjectId: undefined,
			}
		});
	}

	const handleDeleteProject = () => {
		setProjectsState(prevState => {
			return {
				...prevState,
				selectedProjectId: undefined,
				projects: prevState.projects.filter(p => p.id !== prevState.selectedProjectId)
			}
		});
	}

	const selectedProjects = projectsState.projects.find(p => p.id === projectsState.selectedProjectId);
	let content = <SelectedProjects tasks={projectsState.tasks} onAddTask={handleAddTask} onDeleteTask={handleDeleteTask} project={selectedProjects} onDelete={handleDeleteProject} />;
	if (projectsState.selectedProjectId === null) {
		content = <NewProject onAdd={handleAddProject} onCancel={handleCancelAppProject} />;
	} else if (projectsState.selectedProjectId === undefined) {
		content = <NoProjectSelected onStartAddProject={handleStartAddProject} />;
	}

  return (
    <main className={"h-screen my-8 flex gap-8"}>
			<ProjectsSidebar
				projects={projectsState.projects}
				onStartAddProject={handleStartAddProject}
				onSelectProject={handleSelectProject}
				seletedProjectId={projectsState.selectedProjectId}
			/>
	    { content }
    </main>
  );
}

export default App;
