import React from 'react';
import { MetricsStrip, SplitBlock, FigureGrid, CalloutBox } from '../../components/SpecBlocks';

const BASE = import.meta.env.BASE_URL;

export const meta = {
  slug: 'rsa-renewable-2025',
  tier: 2,                  // 1 = Flagship Dossier, 2 = Selected Build
  order: 2,                 // Controls display order
  featuredOnHome: true,     // Shows as one of the 3 big cards on Home
  category: 'HACKATHONS',
  tag: '#HACKATHONS',
  title: 'Renewable Energy Hackathon 2025',
  role: 'Microcontroller Software',
  timeline: 'Oct 2025',
  organization: 'Robotics Student Association Delft',
  stack: ['Serial Communications', 'Robotics'],
  coverImg: `${BASE}images/rsa-renewable-final-robot.jpeg`, 
  schematicType: 'build',
  shortSummary:
    'Buidling a robot equipped with a camera that can climb up a wind turbine for turbine inspection',
};

export function Content() {
  return (
    <>

      <SplitBlock
        heading="Project Description"
        img={`${BASE}images/rsa-renewable-final-robot.jpeg`}
        schematicType="build"
        caption="FIG 1.2 // Car"
        contain
      >
        <p>
          Challenge: design a robot to inspect wind turbines.
          Our solution: robotic car, made out of two flat acrylic panes and four omni-directional wheel. It is equipped with a hole in the middle of the robot to mount with suction tubes to climb up a wall, while the omnidirection wheels ensure the robot never has to rotate so the tube does not get twisted. 
        </p>
      </SplitBlock>

      <SplitBlock
        heading="My role"
        img={`${BASE}images/rsa-renewable-testing-software.jpeg`}
        schematicType="build"
        caption="FIG 1.2 // Testing serial communications with LED ring"
        contain
      >
        <p>
          I took on a software role in this hackathon, implementing the controls of the robot through serial communications. A Python script from my laptop reads keyboard input, sends movement commands over serial, which is then received by the Arduino Uno onboard.
          It is also a cool experience implementing controls for omnidirection wheels, which feels quite counterintuitive in comparison to regular wheels and required quite some trial and error.
        </p>
      </SplitBlock>

      <CalloutBox title="LESSONS LEARNT">
        <p>
          Clean, neat wiring, so we don't end up debugging hardware in the last 10 minutes before the challenge ends. 
        </p>
      </CalloutBox>
    </>
  );
}