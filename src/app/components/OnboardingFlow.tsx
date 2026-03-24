import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, Compass, MapPin, Heart, Sparkles, BookOpen, Landmark } from "lucide-react";
import { Button } from "./ui/button";

const onboardingScreens = [
  {
    id: 1,
    title: "Découvrez l'Afrique",
    subtitle: "Une aventure inoubliable vous attend",
    description: "Des Pyramides de Gizeh aux chutes Victoria, explorez les merveilles du continent",
    images: [
      "https://images.unsplash.com/photo-1560893671-fb4aa5db2cbf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxweXJhbWlkcyUyMGVneXB0JTIwZ2l6YSUyMGFmcmljYXxlbnwxfHx8fDE3NzQzNDY1MTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1627347456206-d3df7d8484b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWN0b3JpYSUyMGZhbGxzJTIwemFtYmlhJTIwemltYmFid2V8ZW58MXx8fHwxNzc0MzQ2NTIwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1592910725283-4a7752699e67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXBlJTIwdG93biUyMHRhYmxlJTIwbW91bnRhaW4lMjBzb3V0aCUyMGFmcmljYXxlbnwxfHx8fDE3NzQzNDY1MjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    locations: ["Pyramides de Gizeh", "Chutes Victoria", "Table Mountain"],
    icon: Compass,
    color: "from-amber-400 via-orange-500 to-amber-600",
  },
  {
    id: 2,
    title: "Bénin - Berceau du Vodoun",
    subtitle: "Histoire et traditions millénaires",
    description: "Du Palais Royal d'Abomey à la Porte du Non-Retour d'Ouidah, plongez dans l'histoire des royaumes du Dahomey",
    images: [
      "https://images.unsplash.com/photo-1753818268804-662cabaa63de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZW5pbiUyMHBhbGFpcyUyMGFib21leSUyMGFmcmljYXxlbnwxfHx8fDE3NzQzNDY3MzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1638427067705-457b6480ed2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZW5pbiUyMG91aWRhaCUyMGRvb3IlMjBubyUyMHJldHVybnxlbnwxfHx8fDE3NzQzNDY3MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1734867744216-441a982a16f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZW5pbiUyMGdhbnZpZSUyMHN0aWx0JTIwdmlsbGFnZXxlbnwxfHx8fDE3NzQzNDY3MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    locations: ["Palais Royal d'Abomey", "Porte du Non-Retour", "Ganvié - Venise Africaine"],
    icon: Landmark,
    color: "from-red-500 via-orange-500 to-yellow-400",
  },
  {
    id: 3,
    title: "Tanzanie - Patrimoine Swahili",
    subtitle: "Croisée des civilisations",
    description: "Stone Town de Zanzibar, architecture swahilie : découvrez l'héritage des routes commerciales ancestrales",
    images: [
      "https://images.unsplash.com/photo-1676480162770-ef5a83baba3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YW56YW5pYSUyMHN0b25lJTIwdG93biUyMHphbnppYmFyJTIwaGlzdG9yaWN8ZW58MXx8fHwxNzc0MzQ2NzMyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1766073229584-546125c9ba54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YW56YW5pYSUyMGhpc3RvcmljJTIwYXJjaGl0ZWN0dXJlJTIwc3dhaGlsaXxlbnwxfHx8fDE3NzQzNDY3Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1699954993465-ad3faa5d0593?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6YW56aWJhciUyMGJlYWNoJTIwdGFuemFuaWF8ZW58MXx8fHwxNzc0MzQ2NTIxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    locations: ["Stone Town", "Architecture Swahilie", "Côtes Historiques"],
    icon: BookOpen,
    color: "from-yellow-400 via-amber-500 to-orange-600",
  },
  {
    id: 4,
    title: "Cultures Vibrantes",
    subtitle: "Immergez-vous dans la diversité",
    description: "Marrakech, médinas ancestrales et marchés colorés : vivez l'âme de l'Afrique",
    images: [
      "https://images.unsplash.com/photo-1628790891451-024e881c49e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJyYWtlY2glMjBtb3JvY2NvJTIwbWVkaW5hfGVufDF8fHx8MTc3NDM0NjUyMXww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1706804198742-b71ec3c1952b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWhhcmElMjBkZXNlcnQlMjBkdW5lcyUyMG1vcm9jY298ZW58MXx8fHwxNzc0MzQ2NTIyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1723922970319-6f92727e13cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwY29sb3JmdWwlMjBjdWx0dXJlJTIwY2VsZWJyYXRpb258ZW58MXx8fHwxNzc0MzQ2Mjc2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    locations: ["Marrakech", "Désert du Sahara", "Marchés locaux"],
    icon: Heart,
    color: "from-orange-400 via-red-500 to-pink-500",
  },
  {
    id: 5,
    title: "Aventures Épiques",
    subtitle: "Des expériences uniques",
    description: "Safari au Serengeti, ascension du Kilimandjaro : des souvenirs inoubliables",
    images: [
      "https://images.unsplash.com/photo-1542882710-db7ae95011ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJlbmdldGklMjBrZW55YSUyMHNhZmFyaSUyMGFuaW1hbHN8ZW58MXx8fHwxNzc0MzQ2NTIxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1511965675262-c4e1e6ac3f06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudCUyMGtpbGltYW5qYXJvJTIwdGFuemFuaWElMjBhZnJpY2F8ZW58MXx8fHwxNzc0MzQ2NTIwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1772290617718-2a0908ff0f35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwc2FmYXJpJTIwd2lsZGxpZmUlMjBzdW5zZXR8ZW58MXx8fHwxNzc0MzQ2Mjc2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    locations: ["Serengeti", "Mont Kilimandjaro", "Safari Cratère"],
    icon: MapPin,
    color: "from-amber-500 via-orange-500 to-yellow-500",
  },
  {
    id: 6,
    title: "Paradis Tropicaux",
    subtitle: "Détendez-vous et profitez",
    description: "Zanzibar, plages de sable blanc et eaux turquoise de l'océan Indien",
    images: [
      "https://images.unsplash.com/photo-1699954993465-ad3faa5d0593?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6YW56aWJhciUyMGJlYWNoJTIwdGFuemFuaWF8ZW58MXx8fHwxNzc0MzQ2NTIxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1586347378036-7a8c24975a61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYmVhY2glMjB0cm9waWNhbCUyMHBhcmFkaXNlfGVufDF8fHx8MTc3NDM0NjI3N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1592910725283-4a7752699e67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXBlJTIwdG93biUyMHRhYmxlJTIwbW91bnRhaW4lMjBzb3V0aCUyMGFmcmljYXxlbnwxfHx8fDE3NzQzNDY1MjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    locations: ["Zanzibar", "Côte du Cap", "Îles Seychelles"],
    icon: Sparkles,
    color: "from-yellow-400 via-amber-500 to-orange-500",
  },
];

export function OnboardingFlow() {
  const [currentScreen, setCurrentScreen] = useState(0);
  const [direction, setDirection] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const screen = onboardingScreens[currentScreen];
  const Icon = screen.icon;

  // Réinitialiser l'index de l'image quand on change d'écran
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [currentScreen]);

  // Carousel automatique des images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % screen.images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [screen.images.length]);

  const handleNext = () => {
    if (currentScreen < onboardingScreens.length - 1) {
      setDirection(1);
      setCurrentScreen(currentScreen + 1);
    } else {
      // Fin de l'onboarding - Vous pouvez naviguer vers l'app principale
      alert("Bienvenue ! Commencez votre aventure africaine 🌍");
    }
  };

  const handlePrevious = () => {
    if (currentScreen > 0) {
      setDirection(-1);
      setCurrentScreen(currentScreen - 1);
    }
  };

  const handleSkip = () => {
    alert("Bienvenue ! Commencez votre aventure africaine 🌍");
  };

  const handleImageChange = (index: number) => {
    setCurrentImageIndex(index);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
    }),
  };

  return (
    <div className="h-screen w-full bg-neutral-950 relative overflow-hidden flex flex-col">
      {/* Content - Image en plein écran */}
      <div className="absolute inset-0">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={screen.id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="absolute inset-0"
          >
            {/* Image plein écran */}
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            >
              <img
                src={screen.images[currentImageIndex]}
                alt={screen.title}
                className="w-full h-full object-cover"
              />
              {/* Filtre gradient pour la lisibilité */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Header */}
      <div className="relative z-10 flex justify-between items-center p-6">
        <motion.div
          className="flex gap-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {onboardingScreens.map((_, index) => (
            <motion.div
              key={index}
              className={`h-1.5 rounded-full transition-all ${
                index === currentScreen
                  ? `w-10 bg-gradient-to-r ${onboardingScreens[index].color}`
                  : "w-1.5 bg-white/40"
              }`}
              layoutId={index === currentScreen ? "activeIndicator" : undefined}
            />
          ))}
        </motion.div>

        <motion.button
          onClick={handleSkip}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium hover:bg-white/20 transition-all"
        >
          Passer ✨
        </motion.button>
      </div>

      {/* Content flottant */}
      <div className="relative z-10 flex-1 flex flex-col justify-between p-8 pb-10">
        {/* Icon flottant animé */}
        <motion.div
          className="flex justify-center"
          key={`icon-${screen.id}`}
          initial={{ scale: 0, rotate: -180, y: -50 }}
          animate={{ scale: 1, rotate: 0, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 15,
            delay: 0.2,
          }}
        >
          <motion.div
            className={`bg-gradient-to-br ${screen.color} p-8 rounded-3xl shadow-2xl`}
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
          >
            <Icon className="w-14 h-14 text-white" strokeWidth={1.5} />
          </motion.div>
        </motion.div>

        <div className="space-y-8">
          {/* Nom du lieu actuel */}
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex justify-center"
          >
            <span className={`inline-flex items-center gap-2 bg-gradient-to-r ${screen.color} px-6 py-3 rounded-full text-white font-semibold shadow-lg`}>
              <span className="text-xl">📍</span>
              {screen.locations[currentImageIndex]}
            </span>
          </motion.div>

          {/* Texte principal */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-3"
            >
              <h1 className="text-5xl font-bold text-white leading-tight drop-shadow-lg">
                {screen.title}
              </h1>
              <p className={`text-2xl font-bold bg-gradient-to-r ${screen.color} bg-clip-text text-transparent drop-shadow-md`}>
                {screen.subtitle}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-white/90 leading-relaxed drop-shadow-md"
            >
              {screen.description}
            </motion.p>
          </div>

          {/* Points indicateurs des images */}
          <div className="flex justify-center gap-3">
            {screen.images.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => handleImageChange(index)}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className={`transition-all rounded-full ${
                  index === currentImageIndex
                    ? `w-10 h-3 bg-gradient-to-r ${screen.color} shadow-lg`
                    : "w-3 h-3 bg-white/50"
                }`}
                aria-label={`Voir ${screen.locations[index]}`}
              />
            ))}
          </div>

          {/* Navigation Buttons - Plus amusants */}
          <div className="flex gap-4">
            {currentScreen > 0 && (
              <motion.button
                onClick={handlePrevious}
                whileHover={{ scale: 1.05, x: -5 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 px-8 py-5 rounded-3xl bg-white/10 backdrop-blur-md border-2 border-white/30 text-white font-bold text-lg hover:bg-white/20 transition-all shadow-xl"
              >
                ← Retour
              </motion.button>
            )}

            <motion.button
              onClick={handleNext}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`${
                currentScreen === 0 ? "w-full" : "flex-1"
              } px-8 py-5 rounded-3xl bg-gradient-to-r ${screen.color} text-white font-bold text-lg border-0 hover:opacity-90 shadow-2xl relative overflow-hidden group`}
            >
              {/* Effet brillant animé */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{
                  x: ["-100%", "100%"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 1,
                }}
              />
              <span className="relative z-10 flex items-center justify-center gap-2">
                {currentScreen < onboardingScreens.length - 1 ? (
                  <>
                    Suivant
                    <ChevronRight className="w-6 h-6" />
                  </>
                ) : (
                  <>
                    🎉 Commencer l'aventure
                  </>
                )}
              </span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Decorative elements - Étoiles dorées */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute w-2 h-2 bg-gradient-to-r ${screen.color} rounded-full`}
          style={{
            top: `${Math.random() * 40 + 10}%`,
            left: `${Math.random() * 80 + 10}%`,
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}