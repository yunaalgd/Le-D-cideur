import React, { useState, useMemo, useEffect } from 'react';
import { 
  Check, 
  Users, 
  Tv, 
  ChevronRight, 
  Plus, 
  Info,
  Settings,
  ArrowLeft,
  LayoutGrid,
  Heart,
  ShieldAlert,
  Scale,
  ThumbsUp,
  MessageCircle,
  CheckCircle2,
  X,
  ChevronDown,
  ChevronUp,
  Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Types
type ModuleFamily = 'PRAGMATIQUE' | 'ÉMOTION' | 'FREINS' | 'VALEURS';

interface Module {
  id: string;
  name: string;
  family: ModuleFamily;
  icon: React.ReactNode;
  description: string;
  question: string;
}

const FAMILIES: Record<ModuleFamily, { color: string; textColor: string; label: string; icon: React.ReactNode }> = {
  PRAGMATIQUE: { color: 'bg-blue-500', textColor: 'text-white', label: 'Pragmatique', icon: <LayoutGrid size={32} /> },
  ÉMOTION: { color: 'bg-rose-500', textColor: 'text-white', label: 'Émotion', icon: <Heart size={32} /> },
  FREINS: { color: 'bg-purple-500', textColor: 'text-white', label: 'Freins', icon: <ShieldAlert size={32} /> },
  VALEURS: { color: 'bg-teal-500', textColor: 'text-white', label: 'Valeurs', icon: <Scale size={32} /> },
};

const MODULES: Module[] = [
  // PRAGMATIQUE
  { id: 'budget', name: 'Budget', family: 'PRAGMATIQUE', icon: <LayoutGrid size={18} />, description: "Ce module permet d'aborder les questions de coût et de financement du projet.", question: "Quel budget mensuel maximum semble raisonnable ?" },
  { id: 'localisation', name: 'Localisation', family: 'PRAGMATIQUE', icon: <LayoutGrid size={18} />, description: "Définir la zone géographique idéale pour l'établissement.", question: "Quelle distance maximale de votre domicile ?" },
  { id: 'soins', name: 'Soins Médicaux', family: 'PRAGMATIQUE', icon: <LayoutGrid size={18} />, description: "Évaluer les besoins en assistance médicale et technique.", question: "Quel niveau de médicalisation est requis ?" },
  { id: 'logistique', name: 'Logistique', family: 'PRAGMATIQUE', icon: <LayoutGrid size={18} />, description: "Organisation pratique du déménagement et des visites.", question: "Qui gère l'inventaire des meubles ?" },
  { id: 'timing', name: 'Timing', family: 'PRAGMATIQUE', icon: <LayoutGrid size={18} />, description: "Définir le calendrier de mise en œuvre de la décision.", question: "Sous quel délai la transition doit-elle se faire ?" },
  
  // ÉMOTION
  { id: 'peur', name: 'Peur Principale', family: 'ÉMOTION', icon: <Heart size={18} />, description: "Identifier les craintes profondes liées au changement.", question: "Quelle est votre plus grande inquiétude ?" },
  { id: 'culpabilite', name: 'Culpabilité', family: 'ÉMOTION', icon: <Heart size={18} />, description: "Libérer la parole sur le sentiment de culpabilité familiale.", question: "Vous sentez-vous responsable de cette situation ?" },
  { id: 'nostalgie', name: 'Nostalgie', family: 'ÉMOTION', icon: <Heart size={18} />, description: "Gérer l'attachement au passé et à la maison familiale.", question: "Quel objet du passé est indispensable ?" },
  { id: 'stress', name: 'Niveau de Stress', family: 'ÉMOTION', icon: <Heart size={18} />, description: "Mesurer la charge mentale de chaque membre.", question: "Sur une échelle de 1 à 10, quel est votre stress ?" },
  { id: 'ressenti', name: 'Ressenti Global', family: 'ÉMOTION', icon: <Heart size={18} />, description: "Partager son intuition sur la direction prise.", question: "Avez-vous un bon pressentiment ?" },
  
  // FREINS
  { id: 'deni', name: 'Le Déni', family: 'FREINS', icon: <ShieldAlert size={18} />, description: "Aborder la difficulté à accepter la réalité physique.", question: "La situation est-elle vraiment tenable ?" },
  { id: 'conflits', name: 'Conflits Passés', family: 'FREINS', icon: <ShieldAlert size={18} />, description: "Éviter que les vieilles rancœurs ne polluent le débat.", question: "Une ancienne dispute bloque-t-elle le dialogue ?" },
  { id: 'urgence', name: 'L\'Urgence', family: 'FREINS', icon: <ShieldAlert size={18} />, description: "Distinguer le nécessaire du précipité.", question: "Sommes-nous obligés de décider aujourd'hui ?" },
  { id: 'communication', name: 'La Communication', family: 'FREINS', icon: <ShieldAlert size={18} />, description: "Améliorer la fluidité des échanges entre nous.", question: "Vous sentez-vous écouté par les autres ?" },
  { id: 'non-dits', name: 'Les Non-dits', family: 'FREINS', icon: <ShieldAlert size={18} />, description: "Mettre en lumière ce que personne n'ose dire.", question: "Y a-t-il un sujet tabou à lever ?" },
  
  // VALEURS
  { id: 'liberte', name: 'Liberté vs Sécurité', family: 'VALEURS', icon: <Scale size={18} />, description: "Trouver l'équilibre entre autonomie et protection.", question: "La sécurité justifie-t-elle moins de liberté ?" },
  { id: 'proximite', name: 'Proximité Famille', family: 'VALEURS', icon: <Scale size={18} />, description: "L'importance du lien géographique avec les proches.", question: "La visite quotidienne est-elle une priorité ?" },
  { id: 'transmission', name: 'Transmission', family: 'VALEURS', icon: <Scale size={18} />, description: "Penser à l'héritage et aux valeurs transmises.", question: "Quel message voulons-nous laisser ?" },
  { id: 'dignite', name: 'Dignité', family: 'VALEURS', icon: <Scale size={18} />, description: "Garantir le respect de la personne en toute situation.", question: "Le choix actuel respecte-t-il sa dignité ?" },
  { id: 'habitudes', name: 'Habitudes de vie', family: 'VALEURS', icon: <Scale size={18} />, description: "Préserver le rythme et les petits plaisirs quotidiens.", question: "Quelle habitude ne doit jamais changer ?" },
];

// --- SUB-COMPONENTS (Outside App to fix focus bug) ---

const ModulePreviewModal = ({ module, onClose, onSelect, isSelected }: { module: Module, onClose: () => void, onSelect: (id: string) => void, isSelected: boolean }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm"
  >
    <motion.div 
      initial={{ scale: 0.9, y: 20 }}
      animate={{ scale: 1, y: 0 }}
      exit={{ scale: 0.9, y: 20 }}
      className="bg-white rounded-[2.5rem] w-full max-w-sm overflow-hidden shadow-2xl"
    >
      <div className={`p-8 ${FAMILIES[module.family].color} text-white`}>
        <div className="flex justify-between items-start mb-4">
          <div className="bg-white/20 p-3 rounded-2xl">
            {FAMILIES[module.family].icon}
          </div>
          <button onClick={onClose} className="bg-white/20 p-2 rounded-full">
            <X size={20} />
          </button>
        </div>
        <h3 className="text-2xl font-black uppercase tracking-tight">{module.name}</h3>
        <p className="text-sm font-bold opacity-60 uppercase tracking-widest">{module.family}</p>
      </div>
      
      <div className="p-8 space-y-6">
        <div>
          <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Description</h4>
          <p className="text-slate-600 font-medium leading-relaxed">{module.description}</p>
        </div>
        
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
          <h4 className="text-xs font-black text-blue-500 uppercase tracking-widest mb-2">Aperçu Question TV</h4>
          <p className="text-slate-900 font-bold italic">"{module.question}"</p>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 py-4 rounded-2xl bg-slate-100 text-slate-600 font-bold active:scale-95 transition-all"
          >
            Fermer
          </button>
          <button 
            onClick={() => { onSelect(module.id); onClose(); }}
            className={`flex-1 py-4 rounded-2xl font-bold active:scale-95 transition-all ${isSelected ? 'bg-rose-100 text-rose-600' : 'bg-slate-900 text-white'}`}
          >
            {isSelected ? 'Retirer' : 'Sélectionner'}
          </button>
        </div>
      </div>
    </motion.div>
  </motion.div>
);

const LibraryScreen = ({ decisionTopic, setDecisionTopic, expandedFamily, setExpandedFamily, selectedModules, toggleModule, setScreen }: any) => {
  const [previewModule, setPreviewModule] = useState<Module | null>(null);

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-slate-50 overflow-hidden">
      <header className="px-8 pt-10 pb-6">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Préparer</h1>
          <button className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center border border-slate-200">
            <Settings size={24} className="text-slate-600" />
          </button>
        </div>

        <p className="text-slate-500 font-medium mb-6 leading-relaxed">
          Écrivez le thème de la discussion et de la décision à prendre, et choisissez parmi les 20 modules ceux qui vous aideront à avancer dans votre décision. <span className="text-blue-600 font-bold">Il est conseillé de choisir au moins un module de chaque famille.</span>
        </p>

        <div className="relative">
          <input 
            type="text"
            placeholder="Quelle décision ?"
            value={decisionTopic}
            onChange={(e) => setDecisionTopic(e.target.value)}
            className="w-full px-6 py-5 bg-white rounded-[2rem] border-2 border-slate-100 shadow-sm focus:outline-none focus:border-blue-500 transition-all text-lg font-semibold placeholder:text-slate-300"
          />
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-8 pb-32 no-scrollbar">
        <div className="grid grid-cols-2 gap-4 mb-8">
          {(Object.keys(FAMILIES) as ModuleFamily[]).map((familyKey) => {
            const family = FAMILIES[familyKey];
            const isExpanded = expandedFamily === familyKey;
            const familyModules = MODULES.filter(m => m.family === familyKey);
            const selectedInFamily = familyModules.filter(m => selectedModules.includes(m.id)).length;

            return (
              <div key={familyKey} className={`${isExpanded ? 'col-span-2' : 'col-span-1'} transition-all duration-300`}>
                <motion.div
                  layout
                  onClick={() => setExpandedFamily(isExpanded ? null : familyKey)}
                  className={`bento-card p-6 cursor-pointer relative overflow-hidden h-40 flex flex-col justify-between ${family.color} ${family.textColor}`}
                >
                  <div className="flex justify-between items-start">
                    <div className="bg-white/20 p-2 rounded-xl">
                      {family.icon}
                    </div>
                    {selectedInFamily > 0 && (
                      <div className="bg-white text-slate-900 w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shadow-lg">
                        {selectedInFamily}
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base md:text-xl font-black uppercase tracking-tight break-words leading-tight">{family.label}</h3>
                    <p className="text-[10px] font-bold opacity-60">5 MODULES</p>
                  </div>
                  <div className="absolute bottom-4 right-4 opacity-30">
                    {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </motion.div>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-wrap gap-2 pt-4 pb-2">
                        {familyModules.map((module) => {
                          const isSelected = selectedModules.includes(module.id);
                          return (
                            <div key={module.id} className="flex items-center gap-1">
                              <button
                                onClick={() => toggleModule(module.id)}
                                className={`px-4 py-3 rounded-2xl font-bold text-sm transition-all border-2 flex items-center gap-2 ${
                                  isSelected 
                                    ? `${family.color} text-white border-transparent shadow-md` 
                                    : `bg-white text-slate-600 border-slate-100 shadow-sm`
                                }`}
                              >
                                {isSelected && <Check size={16} strokeWidth={3} />}
                                {module.name}
                              </button>
                              <button 
                                onClick={(e) => { e.stopPropagation(); setPreviewModule(module); }}
                                className="w-10 h-10 bg-white border border-slate-100 rounded-xl flex items-center justify-center text-slate-400 hover:text-blue-500 transition-colors"
                              >
                                <Eye size={18} />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {previewModule && (
          <ModulePreviewModal 
            module={previewModule} 
            onClose={() => setPreviewModule(null)} 
            onSelect={toggleModule}
            isSelected={selectedModules.includes(previewModule.id)}
          />
        )}
      </AnimatePresence>

      <div className="fixed bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-slate-50 via-slate-50 to-transparent">
        <div className="max-w-md mx-auto">
          <button
            disabled={selectedModules.length === 0}
            onClick={() => setScreen('lobby')}
            className={`w-full py-6 rounded-[2rem] font-black text-xl flex items-center justify-center gap-3 transition-all shadow-2xl ${
              selectedModules.length > 0 
                ? 'bg-slate-900 text-white active:scale-95' 
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            Lancer
            <ChevronRight size={24} strokeWidth={3} />
          </button>
        </div>
      </div>
    </div>
  );
};

const LobbyScreen = ({ setScreen, decisionTopic }: any) => (
  <div className="flex flex-col h-screen max-w-md mx-auto bg-blue-500 text-white">
    <header className="px-8 pt-12 pb-6 flex items-center gap-4">
      <button 
        onClick={() => setScreen('library')}
        className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md"
      >
        <ArrowLeft size={24} />
      </button>
      <div className="flex flex-col">
        <h1 className="text-2xl font-black uppercase tracking-tight">Prêt ?</h1>
        {decisionTopic && (
          <p className="text-xs font-bold opacity-70 truncate max-w-[200px]">{decisionTopic}</p>
        )}
      </div>
    </header>

    <div className="flex-1 px-8 flex flex-col items-center justify-center text-center">
      <div className="mb-12 w-full">
        <div className="bg-white p-10 rounded-[3rem] shadow-2xl transform -rotate-2">
          <span className="text-slate-400 font-black uppercase tracking-widest text-xs mb-4 block">Code Secret</span>
          <span className="text-5xl font-black text-slate-900 tracking-tighter">FAM-852</span>
        </div>
      </div>

      <div className="w-full space-y-3">
        {['Vous', 'Sophie', 'Marc'].map((name, i) => (
          <motion.div 
            key={name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center justify-between px-6 py-5 bg-white/10 rounded-[2rem] backdrop-blur-md border border-white/10"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Users size={20} />
              </div>
              <span className="font-bold text-lg">{name}</span>
            </div>
            <div className="w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
          </motion.div>
        ))}
      </div>
    </div>

    <div className="p-8">
      <button
        onClick={() => setScreen('controller')}
        className="w-full py-7 rounded-[2.5rem] bg-white text-blue-600 font-black text-xl shadow-2xl flex items-center justify-center gap-4 active:scale-95 transition-all"
      >
        <Tv size={28} strokeWidth={3} />
        CASTER SUR LA TV
      </button>
    </div>
  </div>
);

const MirrorTVModal = ({ onClose }: { onClose: () => void }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[110] bg-slate-900 flex flex-col p-6"
  >
    <div className="flex-1 bg-white rounded-[2rem] overflow-hidden flex flex-col shadow-2xl border-4 border-slate-800">
      {/* TV Header Simulation */}
      <div className="bg-slate-100 px-8 py-6 border-b border-slate-200 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white">
            <Tv size={24} />
          </div>
          <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Ce qui est affiché à l'écran</h3>
        </div>
        <div className="px-3 py-1 bg-emerald-100 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest animate-pulse">
          En Direct
        </div>
      </div>

      {/* TV Content Simulation */}
      <div className="flex-1 p-8 overflow-y-auto no-scrollbar">
        <div className="mb-10">
          <span className="text-blue-500 font-black uppercase tracking-[0.2em] text-xs mb-2 block">Module en cours</span>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-none mb-4">Le Budget EHPAD</h2>
          <div className="h-1.5 w-24 bg-blue-500 rounded-full" />
        </div>

        <div className="bg-slate-50 p-8 rounded-[2rem] border-2 border-slate-100 mb-10">
          <p className="text-2xl font-bold text-slate-700 leading-relaxed italic">
            "La place coûte 3000€/mois. Maman a 1500€ de retraite. Il manque 1500€."
          </p>
        </div>

        <div className="grid gap-4">
          <div className="flex items-center gap-4 p-5 bg-playful-yellow/10 rounded-2xl border-2 border-playful-yellow/20">
            <div className="w-12 h-12 rounded-xl bg-playful-yellow flex items-center justify-center text-white font-black text-xl shadow-sm">A</div>
            <p className="font-bold text-slate-800 text-lg">Vendre la maison familiale</p>
          </div>
          <div className="flex items-center gap-4 p-5 bg-playful-blue/10 rounded-2xl border-2 border-playful-blue/20">
            <div className="w-12 h-12 rounded-xl bg-playful-blue flex items-center justify-center text-white font-black text-xl shadow-sm">B</div>
            <p className="font-bold text-slate-800 text-lg">Solliciter les aides de l'État (APA)</p>
          </div>
          <div className="flex items-center gap-4 p-5 bg-playful-rose/10 rounded-2xl border-2 border-playful-rose/20">
            <div className="w-12 h-12 rounded-xl bg-playful-rose flex items-center justify-center text-white font-black text-xl shadow-sm">C</div>
            <p className="font-bold text-slate-800 text-lg">Partage entre les enfants (Solidarité)</p>
          </div>
          <div className="flex items-center gap-4 p-5 bg-playful-green/10 rounded-2xl border-2 border-playful-green/20">
            <div className="w-12 h-12 rounded-xl bg-playful-green flex items-center justify-center text-white font-black text-xl shadow-sm">D</div>
            <p className="font-bold text-slate-800 text-lg">Chercher un établissement moins cher</p>
          </div>
        </div>
      </div>

      {/* TV Footer Simulation */}
      <div className="p-8 border-t border-slate-100">
        <button 
          onClick={onClose}
          className="w-full py-6 rounded-[2rem] bg-slate-900 text-white font-black text-xl shadow-xl active:scale-95 transition-all flex items-center justify-center gap-3"
        >
          Fermer & Voter
          <ChevronRight size={24} strokeWidth={3} />
        </button>
      </div>
    </div>
  </motion.div>
);

const ControllerScreen = ({ selectedModules, setScreen, voteSent, handleVote, decisionTopic }: any) => {
  const [discussionMode, setDiscussionMode] = useState(false);
  const [showMirror, setShowMirror] = useState(false);

  useEffect(() => {
    if (voteSent) {
      const timer = setTimeout(() => setDiscussionMode(true), 1000);
      return () => clearTimeout(timer);
    }
  }, [voteSent]);

  if (discussionMode) {
    return (
      <div className="flex flex-col h-screen max-w-md mx-auto bg-slate-50 overflow-hidden">
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-24 h-24 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6"
          >
            <Check size={48} strokeWidth={4} />
          </motion.div>
          
          <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Vote envoyé !</h2>
          {decisionTopic && (
            <p className="text-slate-500 font-bold mb-4 italic">Sujet : {decisionTopic}</p>
          )}
          <p className="text-xl font-bold text-slate-400 mb-12 uppercase tracking-widest">Moment de discussion</p>
          
          <div className="w-full space-y-6">
            <p className="text-slate-500 font-medium mb-4">Les autres participants ont voté :</p>
            <div className="flex justify-center gap-8">
              <div className="flex flex-col items-center gap-2">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center text-slate-400 text-xl font-bold">S</div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-playful-yellow border-4 border-slate-50" />
                </div>
                <span className="text-xs font-bold text-slate-400">Sophie</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center text-slate-400 text-xl font-bold">M</div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-playful-rose border-4 border-slate-50" />
                </div>
                <span className="text-xs font-bold text-slate-400">Marc</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center text-white text-xl font-bold">V</div>
                  <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-4 border-slate-50 ${
                    voteSent === 'A' ? 'bg-playful-yellow' : 
                    voteSent === 'B' ? 'bg-playful-blue' : 
                    voteSent === 'C' ? 'bg-playful-rose' : 'bg-playful-green'
                  }`} />
                </div>
                <span className="text-xs font-bold text-slate-900">Vous</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-8">
          <button 
            onClick={() => { setDiscussionMode(false); handleVote(null); }}
            className="w-full py-6 rounded-[2rem] bg-slate-900 text-white font-black text-lg active:scale-95 transition-all"
          >
            Question suivante
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-slate-950 overflow-hidden relative">
      {/* Header UX Fix */}
      <div className="px-8 pt-12 pb-6 text-center relative">
        <button 
          onClick={() => setShowMirror(true)}
          className="absolute top-12 right-6 w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-white/40 hover:text-white hover:bg-white/20 transition-all"
          title="Voir le module complet"
        >
          <Eye size={20} />
        </button>

        {decisionTopic && (
          <div className="mb-2 inline-block px-3 py-1 bg-white/10 rounded-full">
            <p className="text-white/60 text-[10px] font-black uppercase tracking-widest">{decisionTopic}</p>
          </div>
        )}
        <h2 className="text-2xl font-black text-white mb-2 tracking-tight">Tout se passe à la télé</h2>
        <p className="text-white/40 font-bold text-sm uppercase tracking-widest">Regardez l'écran principal et votez.</p>
      </div>

      {/* Flat Gamepad Grid */}
      <div className="flex-1 p-6 grid grid-cols-2 grid-rows-2 gap-6">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => handleVote('A')}
          className="rounded-[2.5rem] bg-playful-yellow flex flex-col items-center justify-center gap-4 shadow-md active:opacity-80 transition-all"
        >
          <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-white">
            <ThumbsUp size={40} strokeWidth={3} />
          </div>
          <span className="font-black text-white text-xl tracking-tighter">OPTION A</span>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => handleVote('B')}
          className="rounded-[2.5rem] bg-playful-blue flex flex-col items-center justify-center gap-4 shadow-md active:opacity-80 transition-all"
        >
          <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-white">
            <MessageCircle size={40} strokeWidth={3} />
          </div>
          <span className="font-black text-white text-xl tracking-tighter">OPTION B</span>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => handleVote('C')}
          className="rounded-[2.5rem] bg-playful-rose flex flex-col items-center justify-center gap-4 shadow-md active:opacity-80 transition-all"
        >
          <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-white">
            <Heart size={40} strokeWidth={3} />
          </div>
          <span className="font-black text-white text-xl tracking-tighter">OPTION C</span>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => handleVote('D')}
          className="rounded-[2.5rem] bg-playful-green flex flex-col items-center justify-center gap-4 shadow-md active:opacity-80 transition-all"
        >
          <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-white">
            <CheckCircle2 size={40} strokeWidth={3} />
          </div>
          <span className="font-black text-white text-xl tracking-tighter">OPTION D</span>
        </motion.button>
      </div>

      {/* Mirror TV Modal */}
      <AnimatePresence>
        {showMirror && (
          <MirrorTVModal onClose={() => setShowMirror(false)} />
        )}
      </AnimatePresence>

      {/* Vote Confirmation Overlay */}
      <AnimatePresence>
        {voteSent && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none p-8"
          >
            <div className="bg-white p-10 rounded-[3rem] shadow-2xl flex flex-col items-center gap-4 border-4 border-slate-100">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <Check size={32} strokeWidth={4} />
              </div>
              <span className="text-2xl font-black text-slate-900">VOTE REÇU !</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="p-8 flex justify-center items-center">
        <button onClick={() => setScreen('lobby')} className="text-white/20 font-bold text-xs tracking-widest uppercase">Quitter la session</button>
      </div>
    </div>
  );
};

// --- MAIN APP ---

export default function App() {
  const [screen, setScreen] = useState<'library' | 'lobby' | 'controller'>('library');
  const [decisionTopic, setDecisionTopic] = useState('');
  const [selectedModules, setSelectedModules] = useState<string[]>([]);
  const [expandedFamily, setExpandedFamily] = useState<ModuleFamily | null>(null);
  const [voteSent, setVoteSent] = useState<string | null>(null);

  const toggleModule = (id: string) => {
    setSelectedModules(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const handleVote = (option: string | null) => {
    setVoteSent(option);
  };

  return (
    <div className="min-h-screen font-sans selection:bg-blue-100">
      <AnimatePresence mode="wait">
        {screen === 'library' && (
          <motion.div
            key="library"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "circOut" }}
          >
            <LibraryScreen 
              decisionTopic={decisionTopic}
              setDecisionTopic={setDecisionTopic}
              expandedFamily={expandedFamily}
              setExpandedFamily={setExpandedFamily}
              selectedModules={selectedModules}
              toggleModule={toggleModule}
              setScreen={setScreen}
            />
          </motion.div>
        )}

        {screen === 'lobby' && (
          <motion.div
            key="lobby"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.4, ease: "backOut" }}
          >
            <LobbyScreen setScreen={setScreen} decisionTopic={decisionTopic} />
          </motion.div>
        )}

        {screen === 'controller' && (
          <motion.div
            key="controller"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            transition={{ type: "spring", damping: 15, stiffness: 100 }}
          >
            <ControllerScreen 
              selectedModules={selectedModules} 
              setScreen={setScreen} 
              voteSent={voteSent} 
              handleVote={handleVote} 
              decisionTopic={decisionTopic}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
