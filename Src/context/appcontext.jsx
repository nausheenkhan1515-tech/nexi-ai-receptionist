import { createContext, useContext, useState } from "react";
import {
  users,
  initialAppointments,
  initialEmployees,
  initialLeaves,
  initialActivity,
  initialNotifications,
} from "../data/mockData";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [appointments, setAppointments] = useState(initialAppointments);
  const [employees, setEmployees] = useState(initialEmployees);
  const [leaves, setLeaves] = useState(initialLeaves);
  const [activity, setActivity] = useState(initialActivity);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [aiSettings, setAiSettings] = useState({
    voiceEnabled: true,
    voiceSpeed: 1,
    assistantName: "NEXI",
    autoGreeting: false,
  });

  const addActivity = (user, action) => {
    setActivity((prev) => [
      {
        id: Date.now(),
        user,
        action,
        time: new Date().toLocaleTimeString(),
      },
      ...prev,
    ]);
  };

  const addNotification = (title, message, type = "info") => {
    setNotifications((prev) => [
      {
        id: Date.now(),
        title,
        message,
        type,
        time: new Date().toLocaleTimeString(),
        read: false,
      },
      ...prev,
    ]);
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
  };

  const login = (email, password) => {
    const foundUser = users.find(
      (user) =>
        user.email.toLowerCase() === email.toLowerCase() &&
        user.password === password
    );

    if (foundUser) {
      setCurrentUser(foundUser);
      addActivity(foundUser.name, "logged in");
      addNotification("Login Successful", `Welcome back, ${foundUser.name}`);
      return foundUser;
    }

    return null;
  };

  const logout = () => {
    if (currentUser) addActivity(currentUser.name, "logged out");
    setCurrentUser(null);
  };

  const addAppointment = (data) => {
    const newAppointment = {
      id: Date.now(),
      ...data,
      status: "pending",
      createdBy: currentUser.name,
      createdAt: new Date().toISOString().slice(0, 10),
      handledBy: "",
    };

    setAppointments((prev) => [newAppointment, ...prev]);
    addActivity(currentUser.name, `submitted a ${data.type} request`);
    addNotification(
      "Request Submitted",
      "Your appointment request has been sent to HR."
    );
  };

  const updateStatus = (id, status) => {
    setAppointments((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status, handledBy: currentUser.name }
          : item
      )
    );

    addActivity(
      currentUser.name,
      `${status} request #${id}`
    );

    addNotification(
      status === "approved" ? "Request Approved" : "Request Rejected",
      `Request #${id} was ${status} by ${currentUser.name}.`,
      status === "approved" ? "success" : "warning"
    );
  };

  const addEmployee = (data) => {
    setEmployees((prev) => [
      { id: Date.now(), ...data, status: "Active" },
      ...prev,
    ]);
    addActivity(currentUser.name, `added employee ${data.name}`);
    addNotification("Employee Added", `${data.name} has been added.`);
  };

  const updateLeaveStatus = (id, status) => {
    setLeaves((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
    addActivity(currentUser.name, `${status} leave request #${id}`);
    addNotification(
      "Leave Updated",
      `Leave request #${id} was ${status}.`
    );
  };

  const updateAiSettings = (data) => {
    setAiSettings((prev) => ({ ...prev, ...data }));
    addActivity(currentUser.name, "updated AI configuration");
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        login,
        logout,
        appointments,
        addAppointment,
        updateStatus,
        employees,
        addEmployee,
        leaves,
        updateLeaveStatus,
        activity,
        notifications,
        addNotification,
        markAllRead,
        aiSettings,
        updateAiSettings,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}