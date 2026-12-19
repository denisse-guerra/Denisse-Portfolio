import { useState } from 'react';
import VRHeadset from '../VRHeadset';
import VRMuseumExperience from '../VRMuseumExperience';

// The XR signature moment: an opt-in step after the work, not a gate in front of it.
const StepInside = () => {
  const [showMuseum, setShowMuseum] = useState(false);

  return (
    <section id="step-inside" className="dm-section" aria-labelledby="step-heading">
      <div className="dm-wrap grid items-center gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 id="step-heading" className="dm-h2" style={{ marginBottom: 20 }}>Step inside</h2>
          <p className="dm-lede">
            XR and AI are how I reimagine underperforming systems in healthcare and government: training people
            safely, showing stakeholders what's possible before it's built, and making complex data walkable.
          </p>
          <p className="dm-meta" style={{ marginTop: 16 }}>Click the headset to tour my work in a small XR museum.</p>
        </div>
        <div>
          <VRHeadset key={showMuseum ? 'headset-museum' : 'headset-idle'} onHeadsetActivated={() => setShowMuseum(true)} />
        </div>
      </div>
      {showMuseum && <VRMuseumExperience onExit={() => setShowMuseum(false)} />}
    </section>
  );
};

export default StepInside;
