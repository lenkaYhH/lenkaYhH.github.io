import React from 'react';
import { MetricsStrip, SplitBlock, CalloutBox } from '../../components/SpecBlocks';

const BASE = import.meta.env.BASE_URL;

export const meta = {
  slug: 'rijnmun',
  tier: 2,
  order: 4,
  featuredOnHome: false,
  category: 'LEADERSHIP',
  tag: '#LEADERSHIP',
  title: 'Het Rijnlands Lyceum Model United Nations Conference (RijnMUN)',
  role: 'Conference Executive & Lead Web Developer',
  timeline: '2023 — 2024',
  organization: 'Het Rijnlands Lyceum Oegstgeest',
  stack: ['Leadership', 'Operations & Logistics'],
  coverImg: `${BASE}images/rijnmun-bod.JPEG`, 
  schematicType: 'people',
  shortSummary:
    'Deputy Secretary General for the inaugural 3-day Model UN conference for 170+ delegates across 15 schools, while managing a 27-member board. Building a custom conference website from scratch in HTML/CSS/JS.',
};

export function Content() {
  return (
    <>
      <MetricsStrip
        items={[
          { label: 'DELEGATES', value: '170+ (15 Schools)' },
          { label: 'ORGANISING TEAM', value: '27 Board Members' },
          { label: 'FORMAT', value: '3-Day Conference' },
          { label: 'VOLUNTEERS', value: '30+ Admins' },
        ]}
      />

      <SplitBlock
        heading="CONFERENCE OVERVIEW"
        img={`${BASE}images/rijnmun-bod.JPEG`}
        schematicType="people"
        caption="FIG 5.1 // RijnMUN Student Board of Directors, 2024"
        contain
      >
        <p>
          Coordinated a 27-member student organizing board to run RijnMUN, the first Model UN conference at RLO spanning three days and hosting over 170 delegates from 15 different schools.
        </p>
        <p>
          Co-founded the conference with the role of Deputy Secretary General of Communications. My responsibilities spanned cross-committee scheduling, school delegation
          applications, merch logistics, location arrangement - basically anything related to keeping deadlines and managing who goes where. 
        </p>
        <p>
          In addition, I co-built the RijnMUN website in HTML/CSS/JS directly from scratch, making 1000+ commits over a year. 
        </p>
      </SplitBlock>

      <SplitBlock
        heading="02 // Logistics"
        img={`${BASE}images/rijnmun-events-overview.png`}
        schematicType="web"
        caption="FIG 5.2 // Personal timetables for the conference"
        contain
      >
        <p>
          One of the largest challenges is working with such a large team and dealing with an even larger number of participants. To manage deadlines, I created a timeline of the full conference, sending weekly updates to the full-board to encourage engagement and good communication. For the conference itself, each staff member (including young students volunteering as admins) had their own time-table, to ensure important positions are covered.
        </p>
        <p>
          As the DSG of Communications, I ensured our alumni advisors and teacher supervisors were updated via a monthly update email, whilst our school heads were fully updated on our progress and planning throughout the organising year. I also attended multiple meetings with school staff where we arranged classroom reservations, student absences, and how to set up infostands and clockrooms throughout the school with a regular school day happening alongside the RijnMUN conference.
        </p>
      </SplitBlock>

      <SplitBlock
        heading="03 // Merch & Promotion"
        img={`${BASE}images/rijnmun-merch.JPEG`}
        schematicType="web"
        caption="FIG 5.3 // RijnMUN Merchandise"
        contain
      >
        <p>
          AS the DSG of Communications, I took the initiative to encourage our Publicity & Press team to go above and beyond with their promotional work. This included negotiating available budgets with our school administration for merch, as well as overseeing the merch designs. 
        </p>
      </SplitBlock>

      <CalloutBox title="TAKEAWAYS">
        <p>
          With such a large event, it was crucial that everyone put in their best effort and maintained great communication with each other. In addition, it is highly effective to break the large task into smaller tasks, and assign quantifiable goals for each task such that each person can be held accountable for the delivery of their own work.
        </p>

        <p>The conference information is archived at <a href="https://archive.rijnmun.org/2024/">https://archive.rijnmun.org/2024/</a></p>
      </CalloutBox>
    </>
  );
}