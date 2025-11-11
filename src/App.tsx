import React from "react";
import { TodoList } from "./components/Todo.jsx";
import { ContactManager } from "./components/ContactManager.jsx";
class App extends React.Component {
  render() {
    return (
      <div>
        {/* <h3>Todo Application</h3> */}
        {/* <TodoList /> */}
        <h3>Contact Application</h3>
        <ContactManager />
      </div>
    );
  }
}

export default App;
