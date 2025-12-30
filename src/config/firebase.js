import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Firebase config for user authentication
const authConfig = {
  databaseURL: "https://fir-project-269c5-default-rtdb.firebaseio.com/",
};

// Firebase config for blog posts
const blogConfig = {
  databaseURL: "https://blogpost-d8e8a-default-rtdb.firebaseio.com/",
};

// Initialize Firebase apps
const authApp = initializeApp(authConfig, "authApp");
const blogApp = initializeApp(blogConfig, "blogApp");

// Get database instances
export const authDb = getDatabase(authApp);
export const blogDb = getDatabase(blogApp);
