import { useState } from 'react';
import VRHeadset from '../VRHeadset';
import VRMuseumExperience from '../VRMuseumExperience';
import { useDarkMode } from '../../contexts/DarkModeContext';
import { useThemeColors } from '../../hooks/useThemeColors';

// The XR signature moment, now an opt-in step after the story instead of the gate in front of it.
const StepInside = () => {
  const [showMuseum, setShowMuseum] = useState(false);
  const { isDarkMode } = useDarkMode();
  const themeColors = useThemeColors();

  return (
    <section
      id="step-inside"
      className="py-16 relative"
      style={{ background: themeColors.background.sections?.about || themeColors.background.gradient }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-4xl font-bold text-center mb-4" style={{ color: isDarkMode ? themeColors.colors.white : themeColors.colors.pink[500] }}>
          Step inside
        </h2>
        <p
          className="max-w-3xl mx-auto text-center text-lg mb-8"
          style={{ color: isDarkMode ? themeColors.colors.dark[200] : themeColors.colors.dark[600] }}
        >
          XR and AI are how I reimagine underperforming systems in healthcare and government: training people safely,
          showing stakeholders what's possible before it's built, and making complex data walkable. Put on the headset
          to tour my work.
        </p>
        <div className="flex items-center justify-center">
          <div className="w-full md:max-w-3xl lg:max-w-5xl">
            <VRHeadset key={showMuseum ? 'headset-museum' : 'headset-idle'} onHeadsetActivated={() => setShowMuseum(true)} />
          </div>
        </div>
      </div>
      {showMuseum && <VRMuseumExperience onExit={() => setShowMuseum(false)} />}
    </section>
  );
};

export default StepInside;
