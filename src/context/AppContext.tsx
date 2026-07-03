import React, { createContext, useContext, useState, useEffect } from 'react';
import { type Profile, profileData } from '../data/profileData';
import { type Project, projectsData } from '../data/projectsData';
import { type BlogPost, blogData } from '../data/blogData';
import { type Task, plannerData } from '../data/plannerData';
import { type ContentCalendarItem, calendarData } from '../data/calendarData';
import { type ContactMessage, contactData } from '../data/contactData';


interface AppContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  profile: Profile;
  projects: Project[];
  blogs: BlogPost[];
  tasks: Task[];
  calendarItems: ContentCalendarItem[];
  contacts: ContactMessage[];
  updateProfile: (profile: Profile) => void;
  addProject: (project: Project) => void;
  updateProject: (project: Project) => void;
  deleteProject: (id: string) => void;
  addBlog: (blog: BlogPost) => void;
  updateBlog: (blog: BlogPost) => void;
  deleteBlog: (id: string) => void;
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  addCalendarItem: (item: ContentCalendarItem) => void;
  updateCalendarItem: (item: ContentCalendarItem) => void;
  deleteCalendarItem: (id: string) => void;
  updateContactStatus: (id: string, status: ContactMessage['status'], notes?: string) => void;
  addContactMessage: (msg: Omit<ContactMessage, 'id' | 'createdDate' | 'status'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('dieu_theme');
    return (saved as 'light' | 'dark') || 'dark';
  });

  const [profile, setProfile] = useState<Profile>(() => {
    const saved = localStorage.getItem('dieu_profile');
    return saved ? JSON.parse(saved) : profileData;
  });


  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('dieu_projects');
    return saved ? JSON.parse(saved) : projectsData;
  });

  const [blogs, setBlogs] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('dieu_blogs');
    return saved ? JSON.parse(saved) : blogData;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('dieu_tasks');
    return saved ? JSON.parse(saved) : plannerData;
  });

  const [calendarItems, setCalendarItems] = useState<ContentCalendarItem[]>(() => {
    const saved = localStorage.getItem('dieu_calendar');
    return saved ? JSON.parse(saved) : calendarData;
  });

  const [contacts, setContacts] = useState<ContactMessage[]>(() => {
    const saved = localStorage.getItem('dieu_contacts');
    return saved ? JSON.parse(saved) : contactData;
  });

  // Sync theme class to documentElement
  useEffect(() => {
    localStorage.setItem('dieu_theme', theme);
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    localStorage.setItem('dieu_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('dieu_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('dieu_blogs', JSON.stringify(blogs));
  }, [blogs]);

  useEffect(() => {
    localStorage.setItem('dieu_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('dieu_calendar', JSON.stringify(calendarItems));
  }, [calendarItems]);

  useEffect(() => {
    localStorage.setItem('dieu_contacts', JSON.stringify(contacts));
  }, [contacts]);

  const updateProfile = (newProfile: Profile) => setProfile(newProfile);

  const addProject = (project: Project) => {
    setProjects(prev => [project, ...prev]);
  };

  const updateProject = (updated: Project) => {
    setProjects(prev => prev.map(p => p.id === updated.id ? updated : p));
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  const addBlog = (blog: BlogPost) => {
    setBlogs(prev => [blog, ...prev]);
  };

  const updateBlog = (updated: BlogPost) => {
    setBlogs(prev => prev.map(b => b.id === updated.id ? updated : b));
  };

  const deleteBlog = (id: string) => {
    setBlogs(prev => prev.filter(b => b.id !== id));
  };

  const addTask = (task: Task) => {
    setTasks(prev => [...prev, task]);
  };

  const updateTask = (updated: Task) => {
    setTasks(prev => prev.map(t => t.id === updated.id ? updated : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const addCalendarItem = (item: ContentCalendarItem) => {
    setCalendarItems(prev => [...prev, item]);
  };

  const updateCalendarItem = (updated: ContentCalendarItem) => {
    setCalendarItems(prev => prev.map(i => i.id === updated.id ? updated : i));
  };

  const deleteCalendarItem = (id: string) => {
    setCalendarItems(prev => prev.filter(i => i.id !== id));
  };

  const updateContactStatus = (id: string, status: ContactMessage['status'], notes?: string) => {
    setContacts(prev => prev.map(c => {
      if (c.id === id) {
        return { ...c, status, notes: notes !== undefined ? notes : c.notes };
      }
      return c;
    }));
  };

  const addContactMessage = (msg: Omit<ContactMessage, 'id' | 'createdDate' | 'status'>) => {
    const newMsg: ContactMessage = {
      ...msg,
      id: `msg-${Date.now()}`,
      status: 'New',
      createdDate: new Date().toISOString().split('T')[0]
    };
    setContacts(prev => [newMsg, ...prev]);
  };

  return (
    <AppContext.Provider value={{
      theme, toggleTheme,
      profile, projects, blogs, tasks, calendarItems, contacts,
      updateProfile,
      addProject, updateProject, deleteProject,
      addBlog, updateBlog, deleteBlog,
      addTask, updateTask, deleteTask,
      addCalendarItem, updateCalendarItem, deleteCalendarItem,
      updateContactStatus, addContactMessage
    }}>
      {children}
    </AppContext.Provider>
  );
};


export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
