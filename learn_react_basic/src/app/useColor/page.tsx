import ColorProvider from "./components/ColorContext";
import DisplayColor from "./components/ColorDisplay";

export default function ColorPage() {
  return (
    <ColorProvider>
      <main className="p-4">
        <h1 className="text-xl font-bold mb-4">🎨 Favorite Color App</h1>
        <DisplayColor />
      </main>
    </ColorProvider>
  );
}
