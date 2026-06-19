import axiosInstance from "./axios";

export const fetchSessions = () => axiosInstance.get("/chat/sessions");

export const createSession = (data) => axiosInstance.post("/chat/sessions", data);

export const updateSession = (sessionId, data) =>
  axiosInstance.patch(`/chat/sessions/${sessionId}`, data);

export const fetchMessages = (sessionId) =>
  axiosInstance.get(`/chat/messages/${sessionId}`);

export const sendMessage = (data) => axiosInstance.post("/chat/messages", data);
