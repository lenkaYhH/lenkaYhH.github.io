import React from 'react';
import { MetricsStrip, SplitBlock, FigureGrid, CalloutBox } from '../../components/SpecBlocks';

const BASE = import.meta.env.BASE_URL;

export const meta = {
  slug: 'rlo-student-exchange',
  tier: 2,                  // 1 = Flagship Dossier, 2 = Selected Build
  order: 4,                 // Controls display order
  featuredOnHome: false,     // Shows as one of the 3 big cards on Home
  category: 'CULTURE',
  tag: '#CULTURE',
  title: 'Taiwan-Netherlands Student Exchange',
  role: 'Organiser',
  timeline: 'Feb 2023 - Apr 2024',
  organization: 'Het Rijnlands Lyceum Oegstgeest & Dayuan International High School',
  stack: ['Leadership'],
  coverImg: `${BASE}images/student-exchange.jpeg`, 
  schematicType: 'people',
  shortSummary:
    'Organised bi-directional student exchange between a Dutch and Taiwanese high school. 60 students participated in the online exchange, whilst 15 students from each side physically visited and lived in each other\'s households for a week.',
};

export function Content() {
  return (
    <>

      <SplitBlock
        heading="Project Description"
        img={`${BASE}images/student-exchange.jpeg`}
        schematicType="build"
        caption="FIG 1.2 // arrival at Taoyuan international airport"
        contain
      >
        <p>
          In late 2023, under the approval of my high-school school staff, I signed up our school to find an exchange partner school in Taiwan. I was then involved in a series of meetings with Taiwanese teachers, where we hosted online sessions and students could present various themes related to their own culture to each other.
          Because the online exchange was such a success, we began fundraising to fund a week-long trip in Taiwan. 
          <br></br>
          In Oct 2024, 15 students from RLO visited Taiwan, each living with their own Taiwanese buddy in local households. The cultural exchange consisted of museums, touristic places, as well as local experiences such as attending high-school classes alongside the Taiwanese students. 
          April 2025, the Taiwanese students paid a return visit to the Netherlands. The entire programme in the Netherlands was planned and designed by students: including museum visits, canoeing, getting guided information about studying in the Netherlands (including a presentation at Leiden University), and more.  
        </p>
      </SplitBlock>
      

      <CalloutBox title="Impact & Outcome">
        <p>
          Now, many years later, many Taiwanese students have chosen to study in Europe and Dutch students have travelled again to Taiwan. A few of us are even still in contact with our exchange buddies!
        </p>
      </CalloutBox>
    </>
  );
}