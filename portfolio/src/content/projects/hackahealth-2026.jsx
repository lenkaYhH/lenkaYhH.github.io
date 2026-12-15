import React from 'react';
import { MetricsStrip, SplitBlock, FigureGrid, CalloutBox } from '../../components/SpecBlocks';

const BASE = import.meta.env.BASE_URL;

export const meta = {
  slug: 'hackahealth-2026',
  tier: 2,                  // 1 = Flagship Dossier, 2 = Selected Build
  order: 1,                 // Controls display order
  featuredOnHome: false,     // Shows as one of the 3 big cards on Home
  category: 'HACKATHONS',
  tag: '#HACKATHONS',
  title: 'Hackahealth 2026',
  role: 'Design & Manufacturing',
  timeline: 'Dec 2026',
  organization: 'TU Delft Mechanical Engineering & TU Delft Robotics Institute ',
  stack: ['CAD', 'Manufacturing'],
  coverImg: `${BASE}images/hackahealth-system.jpeg`, // Leave '' to use vector schematic
  schematicType: 'cubesat',
  shortSummary:
    'Assisting our disabled challenger with putting on a poncho',
};

export function Content() {
  return (
    <>

      <SplitBlock
        heading="Project Description"
        img={`${BASE}images/hackahealth-system.jpeg`}
        schematicType="build"
        caption="FIG 2.1 // Prototype "
        contain
      >
        <p>
          Our challenger, Nynke, has a muscular disease which resulted in deteriorating muscle strengths, so we aim to design something that helps her put on a poncho. 
          As our challenger sits in a wheelchair and does not have sufficient strength to pull clothes over her own head, the main bottleneck remain in getting the collar through her head without causing excess discomfort. 
        </p>
      </SplitBlock>

      <SplitBlock
        heading="Our solution"
        img={`${BASE}images/hackahealth-side-hook.jpeg`}
        schematicType="build"
        caption="FIG 2.2 // Side Hook "
        contain
      >
        <p>
          Our solution: our challenger already uses a Max Twin hoist to support herself in going to bed. Therefore, we designed a frame that attaches to her hoist, so when she sits in her wheelchair under the hoist, the hoist can lift the rolled-up poncho above her head via its existing controls. 
          The poncho's collar was widened in order to assist in getting the collar through the neck. We sewed in magnets into the poncho, to faciliate closing the collar and for the frame (which is equipped with electromagnets) to hold the poncho and release it onto the challenger's head when deployed. 
          I was the manufacturing person of the team, where I designed and lasercut all the pieces based on our group's ideas. One of my designs were the detachable hooks, allowing the frame to be removed and attached whilst ensuring the hooks do not easily fall off. The hooks could also be folded and rotated inwards upon detachment, allowing for easy storage of the overall frame. 
        </p>
      </SplitBlock>

      

      <CalloutBox title="LESSONS LEARNT">
        <p>
          A well planned workflow: break the challenge into smaller chunks, identify bottlenecks, and propose solutions to each sub-problem. 
          Do not underestimate the difficulty of debugging hardware.  
        </p>
      </CalloutBox>
    </>
  );
}