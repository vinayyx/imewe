import { Fragment, useState } from "react";
import {
  Users,
  Globe,
  Hash,
  ChevronDown,
  SlidersHorizontal,
} from "lucide-react";
import MeetPreference from "../Meet/MeetPreference.jsx";
import LocationPreference from "../Meet/LocationPreference.jsx";
import TopicPreference from "../Meet/TopicPreference.jsx";
import OtherOptions from "../Meet/OtherOptions.jsx";

const GENDER_FILTER = "CHAT WITH";
const FROM_FILTER = "FROM";
const TOPIC_FILTER = "TALK ABOUT";

const GENDER_LABELS = { anyone: "Anyone", male: "Male", female: "Female" };

const defaultFilters = [
  {
    icon: Users,
    label: GENDER_FILTER,
    value: "Anyone",
    color: "bg-purple-700",
  },
  { icon: Globe, label: FROM_FILTER, value: "Anywhere", color: "bg-sky-600" },
  { icon: Hash, label: TOPIC_FILTER, value: "Any topic", color: "bg-pink-600" },
];

export default function FilterSection({
  filters = defaultFilters,
  onSelect,
  onOptions,
  isPremium = false,
  onGenderChange,
  onCountriesChange,
  onTopicsChange,
  onSeePlans,
  className = "",
}) {
  const [openSheet, setOpenSheet] = useState(null); // "gender" | "from" | "topic" | null
  const [gender, setGender] = useState("anyone");
  const [countries, setCountries] = useState([]);
  const [fromLabel, setFromLabel] = useState("Anywhere");
  const [showOptions, setShowOptions] = useState(false);
  const [autoConnect, setAutoConnect] = useState(false);

  const [topics, setTopics] = useState([]);

  const closeSheet = () => setOpenSheet(null);

  const handleFilterClick = (filter) => {
    if (filter.label === GENDER_FILTER) return setOpenSheet("gender");
    if (filter.label === FROM_FILTER) return setOpenSheet("from");
    if (filter.label === TOPIC_FILTER) return setOpenSheet("topic");
    onSelect?.(filter);
  };

  const handleGenderChange = (value) => {
    setGender(value);
    onGenderChange?.(value);
  };

  const handleCountriesChange = (codes, label) => {
    setCountries(codes);
    setFromLabel(label);
    onCountriesChange?.(codes);
  };

  const handleTopicsChange = (value) => {
    setTopics(value);
    onTopicsChange?.(value);
  };

  const handleSeePlans = () => {
    closeSheet();
    onSeePlans?.();
  };

  return (
    <>
      <div
        className={`flex items-stretch gap-1 rounded-[2rem] border border-white/20 bg-[#2b2c31]/60 p-1.5 text-white shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-2xl backdrop-saturate-200 sm:p-2 md:gap-2 md:p-3 ${className}`}
      >
        {filters.map((filter, index) => {
          const Icon = filter.icon;
          const isGender = filter.label === GENDER_FILTER;
          const isFrom = filter.label === FROM_FILTER;
          const isTopic = filter.label === TOPIC_FILTER;
          const hasSheet = isGender || isFrom || isTopic;
          const isOpen =
            (isGender && openSheet === "gender") ||
            (isFrom && openSheet === "from") ||
            (isTopic && openSheet === "topic");

          let value = filter.value;
          if (isGender) value = GENDER_LABELS[gender];
          if (isFrom) value = fromLabel;
          if (isTopic) value = topics.join(", ") || "Any topic";

          return (
            <Fragment key={filter.label}>
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="my-3 hidden w-px bg-white/10 md:block"
                />
              )}

              <button
                type="button"
                onClick={() => handleFilterClick(filter)}
                aria-expanded={hasSheet ? isOpen : undefined}
                aria-haspopup={hasSheet ? "dialog" : undefined}
                className={`group flex min-w-0 flex-1 flex-col items-center justify-center gap-1.5 rounded-3xl px-1.5 py-2.5 transition-all duration-300 ease-out hover:bg-white/10 active:scale-[0.97] active:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 md:flex-row md:justify-start md:gap-3 md:px-3 md:py-2 ${
                  isOpen
                    ? "bg-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
                    : ""
                }`}
              >
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full border border-white/30 shadow-[0_4px_12px_rgba(0,0,0,0.3),inset_0_1px_1px_rgba(255,255,255,0.45)] transition-all duration-300 ease-out group-hover:scale-110 group-active:scale-95 md:size-12 ${filter.color}`}
                >
                  <Icon className="size-[18px] transition-transform duration-300 group-hover:rotate-[-6deg] md:size-[22px]" />
                </span>

                <span className="w-full min-w-0 text-center md:w-auto md:text-left">
                  <span className="hidden truncate text-[11px] font-bold tracking-widest text-white/55 sm:block">
                    {filter.label}
                  </span>
                  <span className="block truncate text-xs font-bold transition-colors duration-200 group-hover:text-white sm:text-sm md:text-lg lg:text-xl">
                    {value}
                  </span>
                </span>

                <ChevronDown
                  size={16}
                  className={`ml-auto hidden shrink-0 text-gray-400 transition-all duration-300 ease-out group-hover:text-white md:block ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </Fragment>
          );
        })}

        <button
          type="button"
          onClick={() => setShowOptions(true)}
          aria-label="Options"
          className="group ml-1 flex shrink-0 items-center justify-center gap-3 rounded-3xl border border-white/20 bg-white/10 px-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] font-bold transition-all duration-300 hover:bg-white/20 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 md:px-5"
        >
          <SlidersHorizontal
            size={20}
            className="transition-transform duration-300 ease-out group-hover:rotate-90 group-active:scale-90"
          />
          <span className="hidden md:inline">Options</span>
        </button>
      </div>

      {/* Popups bar ke bahar hain taaki position screen ke hisaab se rahe */}
      <MeetPreference
        open={openSheet === "gender"}
        onClose={closeSheet}
        isPremium={isPremium}
        defaultValue={gender}
        onChange={handleGenderChange}
        onSeePlans={handleSeePlans}
      />

      <LocationPreference
        open={openSheet === "from"}
        onClose={closeSheet}
        isPremium={isPremium}
        defaultValue={countries}
        onChange={handleCountriesChange}
        onSeePlans={handleSeePlans}
      />

      <TopicPreference
        open={openSheet === "topic"}
        onClose={closeSheet}
        defaultValue={topics}
        onChange={handleTopicsChange}
      />

      <OtherOptions
        open={showOptions}
        onClose={() => setShowOptions(false)}
        autoConnect={autoConnect}
        onChange={setAutoConnect}
      />
    </>
  );
}
