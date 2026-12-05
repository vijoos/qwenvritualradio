export interface Series {
  id: string;
  title: string;
}

export interface Genre {
  id: string;
  name: string;
  icon: string;
  color: string;
  glowColor: string;
  description: string;
  series: Series[];
}

export const GENRES: Genre[] = [
  {
    id: "mystery",
    name: "Mystery",
    icon: "🔍",
    color: "#8B5CF6",
    glowColor: "rgba(139, 92, 246, 0.4)",
    description: "Suspenseful tales of intrigue and the unknown",
    series: [
      { id: "OTRR_Suspense_Singles", title: "Suspense" },
      { id: 'OTRR_The_Whistler_Singles', title: "The Whistler" },
      { id: 'OTRR_Molloys_Mystery_Singles', title: "Molloy Mystery" },
      { id: 'OTRR_Hopalong_Singles', title: "Hopalong Cassidy" },
      { id: 'OTRR_The_Mysterious_Traveler_Singles', title: "The Mysterious Traveler" },
      { id: 'OTRR_Cloak_and_Dagger_Singles', title: "Cloak and Dagger" },
    ],
  },
  {
    id: "horror",
    name: "Horror",
    icon: "💀",
    color: "#EF4444",
    glowColor: "rgba(239, 68, 68, 0.4)",
    description: "Chilling stories from beyond the grave",
    series: [
      { id: 'OTRR_Inner_Sanctum_Singles', title: "Inner Sanctum" },
      { id: 'OTRR_Lights_Out_Singles', title: "Lights Out" },
      { id: 'OTRR_The_Hermit_Cave_Singles', title: "The Hermit's Cave" },
      { id: 'OTRR_The_Weird_Circle_Singles', title: "The Weird Circle" },
      { id: 'OTRR_Stay_Tuned_for_Terror_Singles', title: "Stay Tuned for Terror" },
      { id: 'OTRR_The_House_of_Mystery_Singles', title: "House of Mystery" },
    ],
  },
  {
    id: "comedy",
    name: "Comedy",
    icon: "😂",
    color: "#F59E0B",
    glowColor: "rgba(245, 158, 11, 0.4)",
    description: "Laugh-out-loud classic radio humor",
    series: [
      { id: 'OTRR_Jack_Benny_Program', title: "The Jack Benny Program" },
      { id: 'OTRR_Fibber_McGee_and_Molly_Singles', title: "Fibber McGee & Molly" },
      { id: 'OTRR_Amos_and_Andy_Singles', title: "Amos 'n' Andy" },
      { id: 'OTRR_Burns_and_Allen_Singles', title: "Burns & Allen" },
      { id: 'OTRR_Bob_Hope_Singles', title: "The Bob Hope Show" },
      { id: 'OTRR_Our_Miss_Brooks_Singles', title: "Our Miss Brooks" },
    ],
  },
  {
    id: "drama",
    name: "Drama",
    icon: "🎭",
    color: "#3B82F6",
    glowColor: "rgba(59, 130, 246, 0.4)",
    description: "Powerful stories that move the soul",
    series: [
      { id: 'OTRR_Lux_Radio_Theater_Singles', title: "Lux Radio Theater" },
      { id: 'OTRR_CBS_Radio_Workshop_Singles', title: "CBS Radio Workshop" },
      { id: 'OTRR_Family_Theater_Singles', title: "Family Theater" },
      { id: 'OTRR_The_Great_Gildersleeve_Singles', title: "The Great Gildersleeve" },
      { id: 'OTRR_One_Mans_Family_Singles', title: "One Man's Family" },
      { id: 'OTRR_Father_Knows_Best_Singles', title: "Father Knows Best" },
    ],
  },
  {
    id: "scifi",
    name: "Sci-Fi",
    icon: "🚀",
    color: "#06B6D4",
    glowColor: "rgba(6, 182, 212, 0.4)",
    description: "Adventures in space, time, and imagination",
    series: [
      { id: 'OTRR_Dimension_X_Singles', title: "Dimension X" },
      { id: 'OTRR_X_Minus_One_Singles', title: "X-Minus One" },
      { id: 'OTRR_Buck_Rogers_Singles', title: "Buck Rogers" },
      { id: 'OTRR_Exploring_Tomorrow_Singles', title: "Exploring Tomorrow" },
      { id: 'OTRR_2000_Plus_Singles', title: "2000 Plus" },
      { id: 'OTRR_Tomorrow_Singles', title: "Tomorrow" },
    ],
  },
  {
    id: "police",
    name: "Police",
    icon: "🚔",
    color: "#10B981",
    glowColor: "rgba(16, 185, 129, 0.4)",
    description: "Law enforcement action from the front lines",
    series: [
      { id: 'OTRR_Dragnet_Singles', title: "Dragnet" },
      { id: 'OTRR_Gang_Busters_Singles', title: "Gang Busters" },
      { id: 'OTRR_True_Detective_Singles', title: "True Detective" },
      { id: 'OTRR_The_Police_Story_Singles', title: "The Police Story" },
      { id: 'OTRR_G_G_Gideon_Singles', title: "G.G. Gideon" },
      { id: 'OTRR_Counterspy_Singles', title: "Counterspy" },
    ],
  },
  {
    id: "detective",
    name: "Detective",
    icon: "🕵️",
    color: "#EC4899",
    glowColor: "rgba(236, 72, 153, 0.4)",
    description: "Sleuths, gumshoes, and private eyes on the case",
    series: [
      { id: 'OTRR_Adventures_of_Sam_Spade', title: "Adventures of Sam Spade" },
      { id: 'OTRR_Boston_Blackie_Singles', title: "Boston Blackie" },
      { id: 'OTRR_Philip_Marlowe_Singles', title: "Philip Marlowe" },
      { id: 'OTRR_The_Adventures_of_Sherlock_Holmes', title: "Sherlock Holmes" },
      { id: 'OTRR_The_Affair_Singles', title: "The Affair" },
      { id: 'OTRR_Matthew_Abbott_Singles', title: "Matthew Abbott" },
    ],
  },
];

export function getGenreById(id: string): Genre | undefined {
  return GENRES.find((g) => g.id === id);
}
