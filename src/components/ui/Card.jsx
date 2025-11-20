export default function Card({ children, className = "" }) {
  return (
    <div
      className={`bg-white/70 backdrop-blur-xl shadow-lg border border-white/40 rounded-xl p-6 ${className}`}
    >
      {children}
    </div>
  );
}
