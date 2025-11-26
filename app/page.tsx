import Sidenav from "./ui/store/sidenav";

export default function Page() {
  const texts = Array(100).fill(
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
  );

  return (
    <div className="flex flex-col h-full">
      <div className="w-full sticky top-0 z-10">
        <Sidenav />
      </div>
      <div>
        {texts.map((text, index) => (
          <p key={index} className="p-4 border-b">
            {text}
          </p>
        ))}
      </div>
    </div>
  );
}