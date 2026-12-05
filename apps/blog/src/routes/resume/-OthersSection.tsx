import { Typo } from '@idevgon/design-system';
import type { OpenSourceRepository } from '../../interfaces/resume';
import {
  achievementListStyle,
  linkStyle,
  othersListStyle,
  sectionStyle,
} from './-styles';

export function OthersSection({ others }: { others: OpenSourceRepository[] }) {
  return (
    <section className={sectionStyle}>
      <Typo variant="h2" asChild>
        <h2>오픈소스 기여</h2>
      </Typo>
      <div className={othersListStyle}>
        {others.map(({ repository, url, contributions }) => (
          <div key={url}>
            <Typo variant="h3" asChild>
              <h3>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkStyle}
                >
                  {repository}
                </a>
              </h3>
            </Typo>
            <ul className={achievementListStyle}>
              {contributions.map((item) => (
                <li key={item.url}>
                  <Typo variant="body2">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkStyle}
                    >
                      {item.title}
                    </a>
                  </Typo>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
