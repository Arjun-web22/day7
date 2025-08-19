import React from "react";
import Counter from "./components/Counter";
import AlertButton from "./components/AlertButton";
import TextboxUpdater from "./components/TextboxUpdater";
import FeedbackApp from "./components/FeedbackApp";
import Clock from "./components/Clock";
import PropsVsState from "./components/PropsVsState";
import ConditionalRender from "./components/ConditionalRender";
import TaskList from "./components/TaskList";
import FormDemo from "./components/FormDemo";
import RouterApp from "./components/RouterApp";
import ThemeSwitcher from "./components/ThemeSwitcher";

function App() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🌟 React Day 7 – State, Events & Advanced Concepts 🌟</h1>
      
      <div style={styles.card}><Counter /></div>
      <div style={styles.card}><AlertButton /></div>
      <div style={styles.card}><TextboxUpdater /></div>
      <div style={styles.card}><FeedbackApp /></div>
      <div style={styles.card}><Clock /></div>
      <div style={styles.card}><PropsVsState title="Demo Title" /></div>
      <div style={styles.card}><ConditionalRender /></div>
      <div style={styles.card}><TaskList /></div>
      <div style={styles.card}><FormDemo /></div>
      <div style={styles.card}><RouterApp /></div>
      <div style={styles.card}><ThemeSwitcher /></div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f4f6f9",
    minHeight: "100vh",
  },
  heading: {
    color: "#333",
    marginBottom: "30px",
  },
  card: {
    background: "#fff",
    margin: "15px auto",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    width: "60%",
  }
};

export default App;
