import React from 'react';
import { MetricsStrip, SplitBlock, FigureGrid, CalloutBox } from '../../components/SpecBlocks';

const BASE = import.meta.env.BASE_URL;

export const meta = {
  slug: 'bitflip-payload',
  tier: 1,                  // 1 = Flagship Dossier, 2 = Selected Build
  order: 1,                 // Controls display order
  featuredOnHome: true,     // Shows as one of the 3 big cards on Home
  category: 'SPACE SYSTEMS & EMBEDDED',
  tag: '#AEROSPACE',
  title: 'Da Vinci Satellite — Bitflip Payload',
  role: 'Bitflip Payload Lead Engineer (prev. Bitflip Payload Software Engineer)',
  timeline: 'MAR 2026 — PRESENT',
  organization: 'TU Delft / ESA Fly Your Satellite!',
  stack: ['C++', 'STM32', 'I2C', 'SRAM', 'TVAC Testing', 'ESA ESEC'],
  coverImg: `${BASE}images/bitflip-tvac.JPEG`, // Leave '' to use vector schematic
  schematicType: 'cubesat',
  shortSummary:
    'Building 2U CubeSat under ESA Fly Your Satellite! Programme with TU Delft students, working on observing the impact of space radiation on data corruption (bitflips). Conducted 7-day TVAC qualification testing at ESA Belgium and leading assembly of Bitflip Payload\'s Flight Model.',
};

export function Content() {
  return (
    <>
      <MetricsStrip
        items={[
          { label: 'SPACECRAFT BUS', value: '2U CubeSat (ESA FYS!)' },
          { label: 'PAYLOAD', value: '5 PCBs with STM32, SRAMs. I2C Communication' },
          { label: 'CURRENT STAGE', value: 'FLIGHT MODEL ASSEMBLY' },
          { label: 'TARGET LAUNCH', value: 'Early 2028 (LEO)' },
        ]}
      />

      <SplitBlock
        heading="01 // MISSION OBJECTIVE & RADIATION OBSERVATION"
        img={`${BASE}images/dvs_logo_corrupted.jpg`}
        schematicType="cubesat"
        caption="FIG 1.2 // Simulated bitflip on our logo "
        contain
      >
        <p>
          The Bitflip Payload aims to investigate single-event upsets (radiation-induced bitflips) in Low
          Earth Orbit by uploading images to onboard SRAM chips and periodically scanning
          its memory to detect data corruption.
        </p>
        <p>
          Joining in March 2026, I began as a Bitflip Payload Software Engineer where I implemented higher-level functions in Python to interface with the Payload Manager. 
          Beyond software, I conducted week-long thermal vacuum testing (TVAC) at European Space Agency's CubSat Support Facility (CSF) in Belgium, and follow-up testing for Non-Conformance Reports. 
          Following qualification, I transitioned from software to Bitflip Payload Lead Engineer, where I now coordinate directly with European Space Agency (ESA) FYS! team and assemble the Bitflip Flight Model ahead of our planned early 2028 launch.
        </p>
      </SplitBlock>

      <SplitBlock
        heading="02 // THERMAL VACUUM TESTS & NON-CONFORMANCE"
        img={`${BASE}images/ncr-bitflip-freezer.jpeg`}
        schematicType="test"
        caption="FIG 1.3 // NCR Testing at TU Delft"
      >
        <p>
          Thermal vacuum testing involved 8 cycles through the hot and cold extremes of the payload's operational temperature range. As the Bitflip Payload Operator during the Test Campaign, I inspected and documented the full process, as well as conducting our functional test throughout the temperature cycles.
        </p>
        <p>
          During the campaign, I noticed frequent I2C communication failures with the Payload during the cold plateau of the thermal cycles. For this, we received a minor Non-Conformance (NCR), which we had to re-investigate in the labs back at TU Delft. In order to replicate cold temperatures with limited lab equipment, we were able to replicate the -15 degrees Celsius conditions with a food freezer within our faculty lab.
        </p>
      </SplitBlock>

      <CalloutBox title="CURRENT PROGRESS">
        <p>
          Assembling Bitflip Payload's Flight Model, which entails assembling an exact replicate of the previous Qualification Model. This includes soldering SMD components with a reflow oven.  
        </p>
      </CalloutBox>
    </>
  );
}