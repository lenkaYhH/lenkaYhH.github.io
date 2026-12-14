import React from 'react';
import { MetricsStrip, SplitBlock, FigureGrid, CalloutBox } from '../../components/SpecBlocks';

const BASE = import.meta.env.BASE_URL;

export const meta = {
  slug: 'intro-to-rc',
  tier: 2,                  // 1 = Flagship Dossier, 2 = Selected Build
  order: 3,                 // Controls display order
  featuredOnHome: true,     // Shows as one of the 3 big cards on Home
  category: 'BUILD',
  tag: '#BUILD',
  title: 'Introduction to Remote-Controlled UAVs',
  role: 'Design & Manufacturing',
  timeline: 'Nov 2025 - Jun 2026',
  organization: 'Lambach Aircraft',
  stack: ['CAD', 'Manufacturing'],
  coverImg: `${BASE}images/ITRC-aircraft.jpeg`, // Leave '' to use vector schematic
  schematicType: 'cubesat',
  shortSummary:
    'Introductory project under UAV-building Student Society, Lambach Aircraft. Building a remote-controlled aircraft, with the aim of long endurance whilst carrying loads with first-year BSc Aerospace students. ',
};

export function Content() {
  return (
    <>

      <SplitBlock
        heading="Project Description"
        img={`${BASE}images/ITRC-aircraft.jpeg`}
        schematicType="build"
        caption="FIG 1.2 // Aircraft frame"
        contain
      >
        <p>
          Challenge: build an RC plane that flies for as long as possible holding as much weight (bags of salt) as possible.
        </p>
      </SplitBlock>

      <SplitBlock
        heading="My role in the team"
        img={`${BASE}images/ITRC-CAD-nosecone.jpeg`}
        schematicType="build"
        caption="FIG 1.2 // Section view, nose cone"
        contain
      >
        <p>
          My role was in CAD design for a 3D printed PET-G nosecone to hold the motor, and a square-fuselage that facilitated the ease of attaching and detaching the battery. 
          Optimisations: small thickness nosecone to reduce weight. Fuselage with cut-outs to reduce weight and facilitate removal of batteries.
          Our wing used the airfoil commonly used in gliders, and was made with plywood spars, balsa ribs, and heatshrink cover as its skin.
        </p>
      </SplitBlock>

      <SplitBlock
        heading="Assembly model"
        img={`${BASE}images/ITRC-aircraft-CAD.jpeg`}
        schematicType="build"
        caption="FIG 1.2 // CAD assembly of main aircraft structures"
        contain
      >
        <p>
          I also took charge of assembling the full plane in CAD, given the components designed by fellow team-members. Following CAD design, I manufactured all the structural parts through lasercutting. 
        </p>
      </SplitBlock>

      

      <CalloutBox title="Unfortunately...">
        <p>
          Due to flight field scheduling and heat waves, our test flight date was severely postponed to a a date where no team-members were available. Therefore our RC airplane never flew :(
        </p>
      </CalloutBox>
    </>
  );
}