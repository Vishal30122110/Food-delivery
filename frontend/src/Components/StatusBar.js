export default function StatusBar({ message }) {
  return message ? (
    <div style={{ background: "#dff0d8", padding: 10 }}>
      {message}
    </div>
  ) : null;
}
