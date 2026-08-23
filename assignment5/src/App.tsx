import { useState } from "react";
import { Modal } from "./playground/Modal";
import { Tabs } from "./playground/Tabs";
import { Disclosure } from "./playground/Disclosure";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const tabsData = [
    { id: "one", label: "First Tab", content: <p>Content for the first tab.</p> },
    { id: "two", label: "Second Tab", content: <p>Content for the second tab.</p> },
    { id: "three", label: "Third Tab", content: <p>Content for the third tab.</p> },
  ];

  return (
    <div style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h1>Accessible Components Playground</h1>

      <section style={{ marginBottom: 40 }}>
        <h2>Modal</h2>
        <button onClick={() => setIsModalOpen(true)}>Open Modal</button>
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Example Modal"
        >
          <p>This is the modal content. Try tabbing around — focus should stay trapped in here.</p>
        </Modal>
      </section>

      <section style={{ marginBottom: 40 }}>
        <h2>Tabs</h2>
        <Tabs tabs={tabsData} />
      </section>

      <section>
        <h2>Disclosure</h2>
        <Disclosure summary="Click to expand">
          <p>This is the hidden content that shows up when expanded.</p>
        </Disclosure>
      </section>
    </div>
  );
}

export default App;
