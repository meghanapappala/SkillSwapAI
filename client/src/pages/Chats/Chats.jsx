import ChatWindow from "../../components/Chat/ChatWindow";

function Chats() {
  return (
    <div className="page">
      <section className="section-heading">
        <p className="eyebrow">Matched chat</p>
        <h1>Plan your session before the swap starts.</h1>
      </section>
      <ChatWindow />
    </div>
  );
}

export default Chats;
