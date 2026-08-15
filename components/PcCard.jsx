export default function PcCard({ pc }) {
  const {
    name,
    image,
    price,
    currency = "KM",
    sold = false,
    specs = [],
  } = pc;

  const formattedPrice = price
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-gray-800 dark:bg-gray-800/50">
      <div className="relative aspect-[16/10]">
        {image ? (
          <img
            src={image}
            alt={name}
            className={`h-full w-full object-cover ${sold ? "grayscale" : ""}`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-600 to-blue-800 text-white dark:from-blue-500 dark:to-blue-700">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-16 w-16 opacity-80"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25"
              />
            </svg>
          </div>
        )}

        {sold ? (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-900/50">
            <span className="rotate-[-12deg] rounded-lg border-2 border-red-500 bg-white/90 px-4 py-1 text-xl font-extrabold uppercase tracking-widest text-red-500">
              Prodano
            </span>
          </div>
        ) : (
          <span className="absolute left-3 top-3 rounded-full bg-green-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
            U prodaji
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-semibold text-gray-900 dark:text-white">
          {name}
        </h3>

        <ul className="mt-4 flex-1 space-y-2">
          {specs.map((spec) => (
            <li
              key={spec.label}
              className="flex items-center justify-between gap-2 border-b border-gray-100 pb-2 text-sm dark:border-gray-800"
            >
              <span className="text-gray-500 dark:text-gray-400">
                {spec.label}
              </span>
              <span className="text-right font-medium text-gray-800 dark:text-gray-200">
                {spec.value}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
            {formattedPrice} {currency}
          </p>
          {sold && (
            <span className="text-sm font-medium text-red-600 dark:text-red-400">
              Prodano
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
