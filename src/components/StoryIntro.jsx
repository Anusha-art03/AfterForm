
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import "./StoryIntro.css";

export default function StoryIntro({ onComplete }) {
  const introRef = useRef(null);
  const [activeScene, setActiveScene] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goToScene = (nextScene) => {
    if (isTransitioning || nextScene < 0 || nextScene > 4) return;

    if (nextScene === 4 && activeScene === 3) {
      // Scene 5 is the brand reveal; its own click completes the intro.
    }

    const current = introRef.current?.querySelector(
      `.scene-${["one", "two", "three", "four", "five"][activeScene]}`
    );

    const next = introRef.current?.querySelector(
      `.scene-${["one", "two", "three", "four", "five"][nextScene]}`
    );

    if (!current || !next) return;

    setIsTransitioning(true);

    const tl = gsap.timeline({
      onComplete: () => {
        setActiveScene(nextScene);
        setIsTransitioning(false);
      },
    });

    // Special box-opening moment
    if (activeScene === 0 && nextScene === 1) {
      tl.to(".discarded-box", {
        rotation: 8,
        scale: 1.12,
        y: -35,
        duration: 0.35,
        ease: "power2.in",
      });

      tl.to(
        ".box-paper",
        {
          y: -100,
          rotation: 35,
          opacity: 0,
          stagger: 0.08,
          duration: 0.45,
        },
        "<"
      );
    }

    tl.to(current, {
      autoAlpha: 0,
      y: -25,
      duration: 0.55,
      ease: "power2.inOut",
    });

    tl.set(next, {
      autoAlpha: 1,
      y: 25,
    });

    tl.to(next, {
      y: 0,
      duration: 0.7,
      ease: "power3.out",
    });

    // Animate objects in the newly revealed scene
    const selectors = [
      null,
      ".material-piece",
      ".transform-piece",
      ".possibility-object",
      ".final-logo",
    ];

    if (selectors[nextScene]) {
      tl.fromTo(
        selectors[nextScene],
        { opacity: 0, y: 45, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.12,
          duration: 0.65,
          ease: "power2.out",
        },
        "-=0.45"
      );
    }

    if (nextScene === 4) {
      tl.fromTo(
        ".final-tagline",
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6 },
        "-=0.3"
      );
    }
  };

  useEffect(() => {
    const root = introRef.current;
    if (!root) return;

    const scenes = root.querySelectorAll(".story-scene");

    gsap.set(scenes, {
      autoAlpha: 0,
      y: 25,
      pointerEvents: "none",
    });

    gsap.set(scenes[0], {
      autoAlpha: 1,
      y: 0,
      pointerEvents: "auto",
    });

    gsap.set(
      [
        ".material-piece",
        ".transform-piece",
        ".possibility-object",
        ".final-logo",
        ".final-tagline",
      ],
      { opacity: 0 }
    );

    return () => {
      gsap.killTweensOf(scenes);
    };
  }, []);

  const completeIntro = () => {
    if (isTransitioning) return;
    onComplete?.();
  };

  return (
    <div className="story-intro" ref={introRef}>
      <div className="story-stage">
        <div className="story-grain" />
        <div className="story-vignette" />

        <header className="intro-topbar">
          <span>AFTERFORM / STUDIO</span>
          <span>THE AFTERLIFE OF MATERIALS</span>
        </header>

        {/* SCENE ONE */}
        <section className="story-scene scene-one">
          <div className="scene-one-visual">
            <div
              className="discarded-box clickable-object"
              onClick={() => goToScene(1)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  goToScene(1);
                }
              }}
            >
              <div className="box-top" />
              <div className="box-front">
                <span>AFTER</span>
              </div>
              <div className="box-side" />
              <div className="box-shadow" />
            </div>

            <div className="box-paper paper-left" />
            <div className="box-paper paper-right" />
            <span className="click-hint">CLICK THE BOX ↗</span>
          </div>

          <div className="scene-copy">
            <p className="story-eyebrow">A STORY OF WHAT WE LEAVE BEHIND</p>
            <h1 className="story-heading">
              The end of
              <br />
              <em>something.</em>
            </h1>
            <p className="story-caption">
              It served its purpose. We thought its story was over.
            </p>
          </div>
        </section>

       {/* SCENE TWO */}
<section className="story-scene scene-two">
  <div className="material-landscape">

    <div
      className="material-piece material-cardboard clickable-object"
      onClick={() => goToScene(2)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          goToScene(2);
        }
      }}
    >
      <span>CARDBOARD</span>
    </div>

    <div
      className="material-piece material-paper clickable-object"
      onClick={() => goToScene(2)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          goToScene(2);
        }
      }}
    >
      <span>PAPER</span>
    </div>

    <div
      className="material-piece material-fabric clickable-object"
      onClick={() => goToScene(2)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          goToScene(2);
        }
      }}
    >
      <span>TEXTILE</span>
    </div>

    <div
      className="material-piece material-wood clickable-object"
      onClick={() => goToScene(2)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          goToScene(2);
        }
      }}
    >
      <span>WOOD</span>
    </div>

    <span className="click-hint">SELECT A MATERIAL ↗</span>
  </div>

  <div className="scene-copy scene-copy-left">
    <p className="story-eyebrow">WHAT REMAINS</p>
    <h1 className="story-heading">
      Left
      <br />
      <em>behind.</em>
    </h1>
    <p className="story-caption">
      Different textures. Different stories. All overlooked.
    </p>
  </div>
</section>

        {/* SCENE THREE */}
        <section className="story-scene scene-three">
          <div
            className="transformation-art clickable-object"
            onClick={() => goToScene(3)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") goToScene(3);
            }}
          >
            <div className="transform-piece transform-a" />
            <div className="transform-piece transform-b" />
            <div className="transform-piece transform-c" />
            <div className="transform-piece transform-d" />
            <div className="transform-orbit" />
            <span className="transform-mark">↗</span>
            <span className="click-hint">REIMAGINE ↗</span>
          </div>

          <div className="scene-copy">
            <p className="story-eyebrow">A DIFFERENT WAY OF SEEING</p>
            <h1 className="story-heading">
              Look
              <br />
              <em>again.</em>
            </h1>
            <p className="story-caption">
              What we see as waste may hold another possibility.
            </p>
          </div>
        </section>

        {/* SCENE FOUR */}
        <section className="story-scene scene-four">
          <div className="possibility-art">
            <div
              className="possibility-object object-vase clickable-object"
              onClick={() => goToScene(4)}
              role="button"
              tabIndex={0}
            >
              <span />
            </div>
            <div
              className="possibility-object object-lamp clickable-object"
              onClick={() => goToScene(4)}
              role="button"
              tabIndex={0}
            >
              <span />
            </div>
            <div
              className="possibility-object object-planter clickable-object"
              onClick={() => goToScene(4)}
              role="button"
              tabIndex={0}
            >
              <span />
            </div>
            <span className="click-hint">DISCOVER WHAT'S POSSIBLE ↗</span>
          </div>

          <div className="scene-copy scene-copy-left">
            <p className="story-eyebrow">THE ART OF REIMAGINING</p>
            <h1 className="story-heading">
              A different
              <br />
              <em>possibility.</em>
            </h1>
            <p className="story-caption">
              One material can become something entirely new.
            </p>
          </div>
        </section>

        {/* SCENE FIVE */}
        <section className="story-scene scene-five">
          <p className="story-eyebrow">THE AFTERLIFE OF MATERIALS</p>
          <div className="final-rule" />

          <h1
            className="final-logo clickable-object"
            onClick={completeIntro}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") completeIntro();
            }}
          >
            AFTERFORM<span>.</span>
          </h1>

          <p className="final-tagline">NOTHING IS JUST WASTE.</p>

          <div className="final-bottom-line">
            <span>SEE MATERIALS DIFFERENTLY.</span>
            <span>CLICK TO EXPLORE ↗</span>
          </div>
        </section>

        <div className="intro-scroll-hint">
          <span>CLICK OBJECTS TO EXPLORE</span>
          <span className="scroll-line" />
        </div>

        <footer className="intro-footer">
          <span>© AFTERFORM 2026</span>
          <span>MADE TO SEE BEYOND THE SURFACE</span>
        </footer>
      </div>
    </div>
  );
}
