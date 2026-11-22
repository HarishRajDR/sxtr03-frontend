type FlagClass = `fi-${string}`;

// Extracted all drivers and their nationalities
const nationalities: Record<string, FlagClass> = {
  American: "fi-us",
  Argentine: "fi-ar",
  Australian: "fi-au",
  Austrian: "fi-at",
  Belgian: "fi-be",
  Brazilian: "fi-br",
  British: "fi-gb",
  Bulgarian: "fi-bg",
  Canadian: "fi-ca",
  Chilean: "fi-cl",
  Chinese: "fi-cn",
  Colombian: "fi-co",
  Czech: "fi-cz",
  Danish: "fi-dk",
  Dutch: "fi-nl",
  "East German": "fi-de",
  Estonian: "fi-ee",
  Finnish: "fi-fi",
  French: "fi-fr",
  German: "fi-de",
  Hungarian: "fi-hu",
  Indian: "fi-in",
  Indonesian: "fi-id",
  Irish: "fi-ie",
  Italian: "fi-it",
  Japanese: "fi-jp",
  Liechtensteiner: "fi-li",
  Malaysian: "fi-my",
  Mexican: "fi-mx",
  Monegasque: "fi-mc",
  "New Zealander": "fi-nz",
  Polish: "fi-pl",
  Portuguese: "fi-pt",
  Rhodesian: "fi-zw",
  Russian: "fi-ru",
  "South African": "fi-za",
  Spanish: "fi-es",
  Swedish: "fi-se",
  Swiss: "fi-ch",
  Thai: "fi-th",
  Uruguayan: "fi-uy",
  Venezuelan: "fi-ve",
};

const getClass = (demonym: string): FlagClass => {
  return nationalities[demonym] || "fi-xx";
};

export function Flag({ demonym }: { demonym: string }) {
  return (
    <span
      className={`fi ${getClass(demonym)} text-xs rounded-xs`}
      title={demonym}
    />
  );
}
