import { Tag, Typo } from '@idevgon/design-system';
import type { ResumeData } from '../../interfaces/resume';
import { sectionStyle, skillsWrapperStyle } from './-styles';

export function SkillsSection({ skills }: { skills: ResumeData['skills'] }) {
  return (
    <section className={sectionStyle}>
      <Typo variant="h2" asChild>
        <h2>기술</h2>
      </Typo>
      {Object.entries(skills).map(([category, items]) => (
        <div className={skillsWrapperStyle} key={category}>
          <Typo variant="body2" asChild>
            <strong>{category}</strong>
          </Typo>
          {items.map((skill) => (
            <Typo asChild variant="body2" key={skill}>
              <Tag>{skill}</Tag>
            </Typo>
          ))}
        </div>
      ))}
    </section>
  );
}
