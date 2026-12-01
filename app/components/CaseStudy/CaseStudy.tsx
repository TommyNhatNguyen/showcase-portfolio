import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import type { CaseStudy as CaseStudyData, Shot } from "../../constants/cases";
import Button from "../Button/Button";

function WebShot({ shot }: { shot: Shot }) {
  return (
    <li className="case__shot">
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes="(max-width: 1240px) 100vw, 1240px"
        quality={90}
      />
      <div className="case__shot-copy">
        <h3>{shot.caption}</h3>
        {shot.text ? <p>{shot.text}</p> : null}
      </div>
    </li>
  );
}

function AppShot({ shot }: { shot: Shot }) {
  return (
    <li className="case__app">
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes="(max-width: 1200px) 50vw, 360px"
        quality={90}
      />
      <p>{shot.caption}</p>
    </li>
  );
}

export default function CaseStudy({ study }: { study: CaseStudyData }) {
  return (
    <main className="case">
      <section className="case__hero --ptb">
        <div className="container">
          <p className="case__kicker">{study.kicker}</p>
          <h1 className="case__title">
            {study.title}
            <span> {study.accent}</span>
          </h1>
          <p className="case__lead para">{study.lead}</p>
        </div>
      </section>

      {study.web ? (
        <section className="case__web --ptb">
          <div className="container">
            <div className="case__head">
              <div>
                <p className="case__kicker">Website</p>
                <h2>Desktop</h2>
              </div>
              {study.web.href ? (
                <Button
                  href={study.web.href}
                  target="_blank"
                  variant="talk"
                  icon={FiArrowUpRight}
                  iconPosition="right"
                  isRounded={false}
                >
                  {study.web.label}
                </Button>
              ) : null}
            </div>
            <ul className="case__shots">
              {study.web.shots.map((shot) => (
                <WebShot key={shot.src} shot={shot} />
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {study.app ? (
        <section className="case__mobile --ptb">
          <div className="container">
            <div className="case__head">
              <div>
                <p className="case__kicker">iOS app</p>
                <h2>On the App Store</h2>
              </div>
              <Button
                href={study.app.href}
                target="_blank"
                variant="talk"
                icon={FiArrowUpRight}
                iconPosition="right"
                isRounded={false}
              >
                {study.app.label}
              </Button>
            </div>
            <ul className="case__apps">
              {study.app.shots.map((shot) => (
                <AppShot key={shot.src} shot={shot} />
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </main>
  );
}
