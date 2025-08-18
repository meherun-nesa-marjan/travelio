import ToursGrid from "@/components/ToursGrid";


export default function ToursPage() {
  return (
    <main>
      {/* Show all tours */}
      <ToursGrid showSearch={true} />
    </main>
  );
}
