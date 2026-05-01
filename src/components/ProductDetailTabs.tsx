import { useState, type JSX } from "react";

const TAB_LIST = [
  { key: "description", label: "Mô tả chi tiết" },
  { key: "specs", label: "Thành phần" },
];

export default function ProductDetailTabs({
  description,
  specs,
}: {
  description: string;
  specs: string;
}) {
  const [active, setActive] = useState<"description" | "specs">("description");

  const contentMap: Record<string, JSX.Element> = {
    description: <div dangerouslySetInnerHTML={{ __html: description }} />,
    specs: <div dangerouslySetInnerHTML={{ __html: specs }} />,
  };

  return (
    <>
      {/* DESKTOP TABS */}
      <div className="hidden md:flex border-b mb-6">
        {TAB_LIST.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActive(tab.key as any)}
            className={`px-6 py-3 border 
              border-b-0 
              text-sm font-semibold
              ${
                active === tab.key
                  ? "text-white bg-purple-600 border-purple-600"
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* MOBILE DROPDOWN */}
      <div className="md:hidden space-y-4">
        {TAB_LIST.map((tab) => {
          const isOpen = active === tab.key;

          return (
            <div key={tab.key} className="border rounded-md">
              <button
                className={`w-full text-left px-4 py-3 font-semibold flex justify-between items-center
                    ${isOpen ? "text-purple-600" : "text-gray-800"}
                `}
                onClick={() => setActive(tab.key as any)}
              >
                {tab.label}
                {!isOpen && <span className="text-lg">⌄</span>}
              </button>

              {isOpen && (
                <div className="px-4 pb-4 text-sm text-gray-700">
                  {contentMap[tab.key]}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* DESKTOP CONTENT */}
      <div className="hidden md:block mt-4 text-gray-700 text-sm">
        {contentMap[active]}
      </div>
    </>
  );
}
