import { Typo } from '@idevgon/design-system';
import type { Introduction } from '../../interfaces/resume';
import { Emphasis } from './-Emphasis';
import {
  introSummaryStyle,
  introSummaryWrapperStyle,
  sectionStyle,
} from './-styles';

export function IntroductionSection({
  introduction,
}: {
  introduction: Introduction;
}) {
  return (
    <section className={sectionStyle}>
      <Typo variant="h2" asChild>
        <h2>{introduction.title}</h2>
      </Typo>
      <div className={introSummaryWrapperStyle}>
        {introduction.summary.map((paragraph) => (
          <Typo key={paragraph} variant="body1" asChild>
            <p className={introSummaryStyle}>
              <Emphasis text={paragraph} />
            </p>
          </Typo>
        ))}
      </div>
    </section>
  );
}
