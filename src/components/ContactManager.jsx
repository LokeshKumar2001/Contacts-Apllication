import React from "react";
const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "16px",
    margin: "12px 0",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    maxWidth: "400px",
  },
  info: {
    display: "flex",
    flexDirection: "column",
  },
  name: {
    margin: "0 0 4px 0",
  },
  email: {
    margin: 0,
    color: "#555",
  },
  buttons: {
    display: "flex",
    gap: "8px",
  },
  editButton: {
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "4px",
    padding: "6px 12px",
    cursor: "pointer",
  },
  deleteButton: {
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    borderRadius: "4px",
    padding: "6px 12px",
    cursor: "pointer",
  },
};
export class ContactManager extends React.Component {
  constructor() {
    super();
    this.state = {
      contacts: [],
      name: "",
      email: "",
      isEditing: false,
      editIndex: null,
    };
  }
  handleNameChange(e) {
    this.setState({ name: e.target.value });
  }
  handleEmailChange(e) {
    this.setState({ email: e.target.value });
  }

  handleAddContact() {
    if (this.state.contacts.name != "" && this.state.contacts.email != "") {
      this.setState({
        contacts: [
          ...this.state.contacts,
          { name: this.state.name, email: this.state.email },
        ],
        name: (this.state.name = ""),
        email: (this.state.email = ""),
      });
    }
  }
  handleEdit(index) {
    this.setState({
      editIndex: index,
      name: this.state.contacts[index].name,
      email: this.state.contacts[index].email,
      isEditing: (this.state.isEditing = true),
    });
  }

  handleDelete(index) {
    const newContacts = this.state.contacts.filter((_, i) => index !== i);
    this.setState({ contacts: newContacts });
  }

  handleUpdateContact() {
    this.state.contacts.splice(this.state.editIndex, 1, {
      name: this.state.name,
      email: this.state.email,
    });
    this.setState({
      contacts: this.state.contacts,
      editIndex: null,
      name: "",
      email: "",
      isEditing: false,
    });
  }
  componentDidUpdate(prevProps, prevStates) {
    if (prevStates.contacts.length !== this.state.contacts.length) {
      const newContacts = this.state.contacts;
      localStorage.setItem("contacts", JSON.stringify(newContacts));
    } else if (prevStates.editIndex !== this.state.editIndex) {
      const newContacts = this.state.contacts;
      localStorage.setItem("contacts", JSON.stringify(newContacts));
    }
  }

  componentDidMount() {
    const data = localStorage.getItem("contacts");
    this.setState({ contacts: JSON.parse(data) || [] });
  }
  render() {
    return (
      <div>
        <h3>Contacts Manager</h3>
        <div>
          <label id="name">Name: </label>
          <input
            type="text"
            id="name"
            placeholder="Enter name...."
            value={this.state.name}
            onChange={(e) => this.handleNameChange(e)}
          />
          <br />
          <label id="email" style={{ marginTop: "20px" }}>
            Email:
          </label>
          <input
            type="email"
            id="email"
            placeholder="Enter email...."
            value={this.state.email}
            style={{ marginTop: "10px" }}
            onChange={(e) => this.handleEmailChange(e)}
          />
          <br />
          {this.state.isEditing === true ? (
            <button
              style={{
                marginTop: "10px",
                backgroundColor: "blue",
                color: "white",
                fontSize: "14px",
                border: "none",
                borderRadius: "2px",
                padding: "8px",
                cursor: "pointer",
              }}
              onClick={() => this.handleUpdateContact()}
            >
              Update Contact
            </button>
          ) : (
            <button
              style={{
                marginTop: "10px",
                backgroundColor: "blue",
                color: "white",
                fontSize: "14px",
                border: "none",
                borderRadius: "2px",
                padding: "8px",
                cursor: "pointer",
              }}
              onClick={() => this.handleAddContact()}
            >
              Add Contact
            </button>
          )}

          {this.state.contacts.length > 0 ? (
            this.state.contacts.map((contact, index) => (
              <div style={styles.card} key={index}>
                <div style={styles.info}>
                  <h3 style={styles.name}>{contact.name}</h3>
                  <p style={styles.email}>{contact.email}</p>
                </div>
                <div style={styles.buttons}>
                  <button
                    style={styles.editButton}
                    onClick={() => this.handleEdit(index)}
                  >
                    Edit
                  </button>
                  <button
                    style={styles.deleteButton}
                    onClick={() => this.handleDelete(index)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p>Your Contacks are to be Added.</p>
          )}
        </div>
      </div>
    );
  }
}
