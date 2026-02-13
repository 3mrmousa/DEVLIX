import { faSpiral } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Loading() {
  return (
    <section className="min-h-screen flex flex-col gap-4 justify-center items-center">
      <h2 className="text-lg font-medium">Loading</h2>

      <div className="w-20 h-20 flex items-center justify-center">
        <FontAwesomeIcon icon={faSpiral} className="animate-spin text-7xl" />
      </div>
    </section>
  );
}
