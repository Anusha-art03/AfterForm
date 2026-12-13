
import { useEffect, useRef, useState } from "react";
import "./App.css";
import "./StoryHero.css";
import StoryIntro from "./components/StoryIntro";
import "./Theme.css";

import Auth from "./Auth";
import { supabase } from "./supabaseClient";


const API_URL = import.meta.env.DEV
  ? "http://localhost:5000"
  : "";

/* =====================================
   SCROLL FUNCTIONS
===================================== */

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const scrollToUpload = () => {
  setTimeout(() => {
    document.getElementById("analyse")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, 100);
};

/* =====================================
   STORYTELLING HERO
===================================== */

function StoryHero({ onStart }) {
  return (
    <section className="story-hero" id="home">
      <div className="story-grain" />

      <div className="story-topline">
        <span>AFTERFORM / MATERIAL STORIES</span>
        <span>01 — A SECOND BEGINNING</span>
      </div>

      <div className="story-content">
        <div className="story-copy">
          <span className="story-eyebrow">
            <span className="story-dot" />
            THE STORY OF WHAT WE THROW AWAY
          </span>

          <h1>
            It served
            <br />
            its purpose.
            <br />
            <em>Or did it?</em>
          </h1>

          <p className="story-description">
            A cardboard box carries something home.
            A piece of fabric becomes yesterday's clothing.
            A plastic container gets emptied.
            And then, we call them waste.
          </p>

          <div className="story-next-line">
            <span>01</span>
            <span>EVERY MATERIAL HAS ANOTHER CHAPTER.</span>
          </div>

          <button className="story-cta" onClick={onStart}>
            GIVE IT ANOTHER CHANCE <span>↗</span>
          </button>
        </div>

        <div
          className="story-visual"
          aria-label="Animated material transformation"
        >
          <div className="story-visual-label">
            <span>FROM DISCARDED</span>
            <span>TO REIMAGINED</span>
          </div>

          <div className="story-orbit orbit-one" />
          <div className="story-orbit orbit-two" />

          <div className="story-scrap scrap-back">
            <span>USED</span>
          </div>

          <div className="story-scrap scrap-left">
            <span>01 / LEFTOVER</span>
          </div>

          <div className="story-cardboard">
            <div className="cardboard-fold fold-one" />
            <div className="cardboard-fold fold-two" />
            <div className="cardboard-stamp">AF—01</div>
          </div>

          <div className="story-transform-arrow">→</div>

          <div className="story-created-object">
            <div className="created-top" />
            <div className="created-side" />
            <div className="created-front">
              <span>REMADE</span>
            </div>
          </div>

          <div className="story-floating-note note-one">
            <span>01</span>
            <strong>DISCARDED</strong>
          </div>

          <div className="story-floating-note note-two">
            <span>02</span>
            <strong>REIMAGINED</strong>
          </div>

          <div className="story-visual-caption">
            <span>THE MATERIAL DOESN'T CHANGE.</span>
            <strong>THE WAY WE SEE IT DOES.</strong>
          </div>
        </div>
      </div>

      <div className="story-bottom">
        <span>NOTHING IS JUST WASTE.</span>
        <span>SCROLL TO DISCOVER ↓</span>
        <span>AFTERFORM © 2026</span>
      </div>
    </section>
  );
}

/* =====================================
   IDEAS GALLERY PAGE
===================================== */

function IdeasPage({ ideas, material, onBack, onOpenProject }) {
  return (
    <main className="ideas-page">
      <header className="ideas-navbar">
        <a
          className="wordmark"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onBack();
          }}
        >
          AFTERFORM<span>.</span>
        </a>

        <button className="back-link" onClick={onBack}>
          ← BACK TO ANALYSIS
        </button>
      </header>

      <section className="ideas-hero">
        <span className="section-label">
           CREATIVE REUSE STUDIO
        </span>

        <h1>
          What could
          <br />
          <em>{material}</em> become?
        </h1>

        <p>
          Explore new possibilities for your material.
          Each idea is a different way to give it another life.
        </p>

        <span className="ideas-count">
          {String(ideas.length).padStart(2, "0")} PROJECT POSSIBILITIES
        </span>
      </section>

      <section className="ideas-grid-section">
        <div className="ideas-grid-heading">
          <span>THE PROJECT COLLECTION</span>
          <span>SELECT AN IDEA TO EXPLORE ↗</span>
        </div>

        {ideas.length === 0 ? (
          <p>No ideas were generated. Please try again.</p>
        ) : (
          <div className="ideas-grid">
            {ideas.map((idea, index) => (
              <button
                className="idea-card"
                key={idea.id || index}
                onClick={() => onOpenProject(idea)}
              >
                <div className="idea-image">
                  <span className="idea-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="idea-arrow">↗</span>

                  <div className="idea-placeholder">
                    <span>AF—{String(index + 1).padStart(3, "0")}</span>
                    <span>CREATIVE POSSIBILITY</span>
                  </div>
                </div>

                <div className="idea-meta">
                  <span>{idea.difficulty || "PROJECT"}</span>
                  <span>
                    {idea.estimatedTime || "TIME NOT SPECIFIED"}
                  </span>
                </div>

                <h2>{idea.title || "Untitled project"}</h2>

                <p>
                  {idea.description ||
                    "Explore this creative reuse possibility."}
                </p>
              </button>
            ))}
          </div>
        )}
      </section>

      <footer className="ideas-footer">
        <span>AFTERFORM / THE AFTERLIFE OF MATERIALS</span>
        <button onClick={onBack}>← RETURN TO ANALYSIS</button>
      </footer>
    </main>
  );
}

/* =====================================
   MATERIAL ANALYSIS PAGE
===================================== */

function AnalysisPage({
  analysisResult,
  isAnalysing,
  analysisError,
  ideasError,
  isLoadingIdeas,
  onBack,
  onExploreIdeas,
}) {
  return (
    <main className="analysis-result-page">
      <header className="ideas-navbar">
        <a
          className="wordmark"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onBack();
          }}
        >
          AFTERFORM<span>.</span>
        </a>

        <button className="back-link" onClick={onBack}>
          ← BACK TO MATERIAL INPUT
        </button>
      </header>

      <section className="analysis-result-hero">
        <div className="section-label">
          <span>AF—ENGINE / MATERIAL INTELLIGENCE</span>
          <span>REPORT / 001</span>
        </div>

        <h1>
          Material
          <br />
          <em>intelligence.</em>
        </h1>

        <p>
          Understanding what your material is, what it can do,
          and what possibilities lie beyond its current form.
        </p>
      </section>

      {isAnalysing && (
        <section className="analysis-loading">
          <div className="analysis-loader">
            <span />
          </div>

          <span>AF—ENGINE / PROCESSING</span>

          <h2>Looking beyond the surface.</h2>

          <p>
            Examining your image and evaluating its material
            properties, condition and possible applications.
          </p>
        </section>
      )}

      {!isAnalysing && analysisError && (
        <section className="analysis-error">
          <span>AF—ENGINE / ANALYSIS INTERRUPTED</span>

          <h2>We couldn't analyse this material.</h2>

          <p>{analysisError}</p>

          <button className="analyse-button" onClick={onBack}>
            RETURN TO UPLOAD ↗
          </button>
        </section>
      )}

      {!isAnalysing && analysisResult && (
        <section className="analysis-report">
          <div className="report-heading">
            <div>
              <span>AF—ENGINE / ANALYSIS COMPLETE</span>

              <h2>
                {analysisResult.material || "Material identified"}
              </h2>

              <p>Material intelligence report / 001</p>
            </div>

            <span className="report-status">
              ANALYSIS COMPLETE
            </span>
          </div>

          <div className="report-overview">
            <div className="report-image">
              <img
                src={analysisResult.imagePreview}
                alt="Uploaded material"
              />
            </div>

            <div className="report-classification">
              <span>01 / MATERIAL CLASSIFICATION</span>

              <div>
                <small>CATEGORY</small>
                <strong>
                  {analysisResult.category || "Not identified"}
                </strong>
              </div>

              <div>
                <small>CONFIDENCE</small>
                <strong>
                  {analysisResult.confidence || "Not specified"}
                </strong>
              </div>

              <div>
                <small>CONDITION</small>
                <strong>
                  {analysisResult.condition || "Not specified"}
                </strong>
              </div>
            </div>
          </div>

          {analysisResult.identificationNote && (
            <div className="report-section">
              <span>02 / IDENTIFICATION NOTE</span>
              <p>{analysisResult.identificationNote}</p>
            </div>
          )}

          {analysisResult.visibleProperties?.length > 0 && (
            <div className="report-section">
              <span>03 / VISIBLE PROPERTIES</span>

              <ul>
                {analysisResult.visibleProperties.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {analysisResult.creativeApplications?.length > 0 && (
            <div className="report-section">
              <span>04 / CREATIVE APPLICATIONS</span>

              <div className="report-application-grid">
                {analysisResult.creativeApplications.map((item, i) => (
                  <article key={i}>
                    <span>
                      CREATIVE / {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3>{item.name}</h3>
                    <p>{item.reason}</p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {analysisResult.industrialApplications?.length > 0 && (
            <div className="report-section">
              <span>05 / INDUSTRIAL APPLICATIONS</span>

              <div className="report-application-grid">
                {analysisResult.industrialApplications.map((item, i) => (
                  <article key={i}>
                    <span>
                      INDUSTRIAL / {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3>{item.name}</h3>
                    <p>{item.reason}</p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {analysisResult.limitations?.length > 0 && (
            <div className="report-section">
              <span>06 / LIMITATIONS</span>

              <ul>
                {analysisResult.limitations.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {analysisResult.precautions?.length > 0 && (
            <div className="report-section">
              <span>07 / PRECAUTIONS</span>

              <ul>
                {analysisResult.precautions.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {analysisResult.verificationNote && (
            <div className="report-section">
              <span>08 / VERIFICATION NOTE</span>
              <p>{analysisResult.verificationNote}</p>
            </div>
          )}

          {ideasError && (
            <p className="upload-error" role="alert">
              {ideasError}
            </p>
          )}

          <div className="report-action">
            <span>THE NEXT STEP / CREATIVE REUSE</span>

            <h2>
              Now, discover what
              <br />
              it could <em>become.</em>
            </h2>

            <button
              className="analyse-button explore-button"
              onClick={onExploreIdeas}
              disabled={isLoadingIdeas}
            >
              {isLoadingIdeas
                ? "GENERATING POSSIBILITIES..."
                : "EXPLORE POSSIBILITIES"}

              {!isLoadingIdeas && <span>↗</span>}
            </button>
          </div>
        </section>
      )}

      <footer className="ideas-footer">
        <span>AFTERFORM / MATERIAL INTELLIGENCE</span>
        <button onClick={onBack}>← BACK TO MATERIAL INPUT</button>
      </footer>
    </main>
  );
}

/* =====================================
   INDIVIDUAL PROJECT PAGE
===================================== */

function ProjectPage({ idea, material, onBack }) {
  if (!idea) return null;

  const youtubeUrl = idea.youtubeSearchQuery
    ? `https://www.youtube.com/results?search_query=${encodeURIComponent(
        idea.youtubeSearchQuery
      )}`
    : "";

  return (
    <main className="project-page">
      <header className="ideas-navbar">
        <a
          className="wordmark"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onBack();
          }}
        >
          AFTERFORM<span>.</span>
        </a>

        <button className="back-link" onClick={onBack}>
          ← BACK TO IDEAS
        </button>
      </header>

      <section className="project-hero">
        <div className="project-hero-content">
          <span className="section-label">
            PROJECT / {idea.id || "01"} — {material}
          </span>

          <h1>{idea.title || "Creative reuse project"}</h1>

          <p>{idea.description || ""}</p>

          <div className="project-stats">
            <div>
              <span>DIFFICULTY</span>
              <strong>{idea.difficulty || "Not specified"}</strong>
            </div>

            <div>
              <span>ESTIMATED TIME</span>
              <strong>{idea.estimatedTime || "Not specified"}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="project-guide">
        <div className="project-guide-heading">
          <span>01 / PROJECT GUIDE</span>

          <h2>
            Make something
            <br />
            <em>meaningful.</em>
          </h2>
        </div>

        <div className="project-guide-content">
          <section className="guide-section">
            <span className="guide-number">01</span>
            <h3>Materials required</h3>

            <ul>
              {(idea.materials || []).map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="guide-section">
            <span className="guide-number">02</span>
            <h3>Tools required</h3>

            <ul>
              {(idea.tools || []).map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="guide-section steps-section">
            <span className="guide-number">03</span>
            <h3>Step-by-step process</h3>

            {(idea.steps || []).map((step, i) => (
              <div className="project-step" key={i}>
                <span>STEP {String(i + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </div>
            ))}
          </section>

          {idea.precautions?.length > 0 && (
            <section className="guide-section">
              <span className="guide-number">04</span>
              <h3>Safety and precautions</h3>

              <ul>
                {idea.precautions.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {youtubeUrl && (
            <section className="youtube-section">
              <span>05 / WATCH AND LEARN</span>

              <h2>See it come together.</h2>

              <p>Find video tutorials related to this project.</p>

              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="youtube-button"
              >
                FIND A YOUTUBE TUTORIAL ↗
              </a>
            </section>
          )}
        </div>
      </section>

      <footer className="ideas-footer">
        <span>AFTERFORM / PROJECT GUIDE</span>
        <button onClick={onBack}>← EXPLORE MORE IDEAS</button>
      </footer>
    </main>
  );
}

/* =====================================
   MAIN APP
===================================== */

function App() {
  const fileInput = useRef(null);
  const previewUrlRef = useRef("");

  // STORY INTRO STATE
  const [showStoryIntro, setShowStoryIntro] = useState(true);

  // UPLOAD STATES
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [uploadError, setUploadError] = useState("");

  // ANALYSIS STATES
  const [analysisResult, setAnalysisResult] = useState(null);
  const [analysisError, setAnalysisError] = useState("");
  const [isAnalysing, setIsAnalysing] = useState(false);

  // IDEAS STATES
  const [ideas, setIdeas] = useState([]);
  const [ideasError, setIdeasError] = useState("");
  const [selectedIdea, setSelectedIdea] = useState(null);
  const [isLoadingIdeas, setIsLoadingIdeas] = useState(false);

  // NAVIGATION STATES
  const [currentPage, setCurrentPage] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  // AUTHENTICATION STATES
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState(null);

  // Restore the existing Supabase session and listen for auth changes.
  useEffect(() => {
    let isMounted = true;

    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        console.error("Supabase session error:", error.message);
        return;
      }

      if (isMounted) {
        setUser(data.session?.user ?? null);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout error:", error.message);
      return;
    }

    setUser(null);
  };

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
    };
  }, []);

  useEffect(() => {
  if (!showStoryIntro || currentPage !== "home") return;

  const previousBodyOverflow = document.body.style.overflow;
  const previousHtmlOverflow = document.documentElement.style.overflow;

  document.body.style.overflow = "hidden";
  document.documentElement.style.overflow = "hidden";

  return () => {
    document.body.style.overflow = previousBodyOverflow;
    document.documentElement.style.overflow = previousHtmlOverflow;
  };
}, [showStoryIntro, currentPage]);

  /* =====================================
     FILE UPLOAD
  ===================================== */

  const handleFile = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setUploadError("Please select a JPG, PNG or WEBP image.");
      event.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setUploadError("Image size must be below 10 MB.");
      event.target.value = "";
      return;
    }

    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
    }

    const preview = URL.createObjectURL(file);
    previewUrlRef.current = preview;

    setSelectedFile(file);
    setImagePreview(preview);

    setAnalysisResult(null);
    setAnalysisError("");

    setIdeas([]);
    setIdeasError("");
    setSelectedIdea(null);

    setUploadError("");
    setCurrentPage("home");

    event.target.value = "";
  };

  const openUpload = () => {
    fileInput.current?.click();
  };

  /* =====================================
     MATERIAL ANALYSIS API
  ===================================== */

  const handleAnalyse = async () => {
    if (!selectedFile || isAnalysing) return;

    setAnalysisResult(null);
    setAnalysisError("");

    setIdeas([]);
    setIdeasError("");

    setIsAnalysing(true);
    setCurrentPage("analysis");

    scrollToTop();

    try {
      const formData = new FormData();
      formData.append("image", selectedFile);

      const response = await fetch(`${API_URL}/api/analyse`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error || "Material analysis failed. Please try again."
        );
      }

      if (!data.analysis || typeof data.analysis !== "object") {
        throw new Error(
          "The AI returned an empty or invalid analysis."
        );
      }

      setAnalysisResult({
        ...data.analysis,
        imagePreview,
      });
    } catch (error) {
      console.error("AFTERFORM analysis error:", error);

      setAnalysisError(
        error.message || "Unable to connect to the AI server."
      );
    } finally {
      setIsAnalysing(false);
    }
  };

  /* =====================================
     GENERATE REUSE IDEAS API
  ===================================== */

  const handleExploreIdeas = async () => {
    if (!analysisResult || isLoadingIdeas) return;

    setIsLoadingIdeas(true);
    setIdeasError("");

    try {
      const response = await fetch(`${API_URL}/api/ideas`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          analysis: analysisResult,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to generate reuse ideas."
        );
      }

      if (!Array.isArray(data.ideas) || data.ideas.length === 0) {
        throw new Error(
          "The AI did not return any project ideas."
        );
      }

      setIdeas(data.ideas);
      setCurrentPage("ideas");

      scrollToTop();
    } catch (error) {
      console.error("AFTERFORM ideas error:", error);

      setIdeasError(
        error.message || "Unable to generate reuse ideas."
      );
    } finally {
      setIsLoadingIdeas(false);
    }
  };

  /* =====================================
     PAGE NAVIGATION
  ===================================== */

  const openProject = (idea) => {
    setSelectedIdea(idea);
    setCurrentPage("project");
    scrollToTop();
  };

  const goBackToIdeas = () => {
    setCurrentPage("ideas");
    scrollToTop();
  };

  const goBackToAnalysis = () => {
    setCurrentPage("analysis");
    scrollToTop();
  };
const replayStory = () => {
  setCurrentPage("home");
  setMenuOpen(false);
  setShowStoryIntro(true);
  window.scrollTo({ top: 0, behavior: "instant" });
};

const finishStory = () => {
  setShowStoryIntro(false);
  window.scrollTo({
    top: 0,
    behavior: "instant",
  });
};
  const goBackToUpload = () => {
    setCurrentPage("home");
    scrollToUpload();
  };

  /* =====================================
     ANALYSIS PAGE
  ===================================== */

  if (currentPage === "analysis") {
    return (
      <AnalysisPage
        analysisResult={analysisResult}
        isAnalysing={isAnalysing}
        analysisError={analysisError}
        ideasError={ideasError}
        isLoadingIdeas={isLoadingIdeas}
        onBack={goBackToUpload}
        onExploreIdeas={handleExploreIdeas}
      />
    );
  }

  /* =====================================
     IDEAS PAGE
  ===================================== */

  if (currentPage === "ideas") {
    return (
      <IdeasPage
        ideas={ideas}
        material={analysisResult?.material || "Your material"}
        onBack={goBackToAnalysis}
        onOpenProject={openProject}
      />
    );
  }

  /* =====================================
     PROJECT PAGE
  ===================================== */

  if (currentPage === "project") {
    return (
      <ProjectPage
        idea={selectedIdea}
        material={analysisResult?.material || "Your material"}
        onBack={goBackToIdeas}
      />
    );
  }

  /* =====================================
     HOMEPAGE
  ===================================== */

  return (
    <>
      {showAuth && (
        <Auth
          onClose={() => setShowAuth(false)}
          onSuccess={(loggedInUser) => setUser(loggedInUser)}
        />
      )}

  {showStoryIntro && currentPage === "home" && (
    <StoryIntro onComplete={finishStory} />
  )}

      <main className="afterform-home">

        {/* NAVIGATION */}

        <header className="navbar">
          <a className="wordmark" href="#home">
            AFTERFORM<span>.</span>
          </a>

          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "CLOSE" : "MENU"}
          </button>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            <a
  href="#home"
  onClick={(e) => {
    e.preventDefault();
    replayStory();
  }}
>
  Story
</a>

            <a
              href="#process"
              onClick={() => setMenuOpen(false)}
            >
              Our approach
            </a>

            {user ? (
              <button
                type="button"
                className="nav-auth"
                onClick={() => {
                  setMenuOpen(false);
                  handleLogout();
                }}
              >
                LOG OUT
              </button>
            ) : (
              <button
                type="button"
                className="nav-auth"
                onClick={() => {
                  setMenuOpen(false);
                  setShowAuth(true);
                }}
              >
                LOGIN / SIGN UP
              </button>
            )}

            <a
              className="nav-cta"
              href="#analyse"
              onClick={() => setMenuOpen(false)}
            >
              Analyse material <span>↗</span>
            </a>
          </nav>
        </header>

        {/* STORY HERO */}

        <StoryHero onStart={scrollToUpload} />

        {/* UPLOAD SECTION */}

        <section className="story-upload-section" id="analyse">
          <div className="story-upload-heading">
            <div>
              <span className="story-section-label">
                02 / THE SECOND CHAPTER
              </span>

              <h2>
                Before you discard,
                <br />
                <em>take a closer look.</em>
              </h2>
            </div>

            <p>
              One image is all we need to begin.
              Let AFTERFORM identify your material,
              understand its properties and uncover
              what it could become.
            </p>
          </div>

          <div className="story-upload-workspace">
            <div className="story-upload-topbar">
              <span>AF—ENGINE / MATERIAL INPUT</span>
              <span>IMAGE ANALYSIS / 001</span>
            </div>

            <div className="story-upload-body">
              <div className="story-upload-info">
                <span className="story-upload-index">
                  01 — INPUT
                </span>

                <h3>
                  Every transformation
                  <br />
                  starts with <em>recognition.</em>
                </h3>

                <p>
                  Upload a clear image of your leftover material.
                  Our AI will examine its visible characteristics
                  and explore potential reuse applications.
                </p>

                <div className="story-upload-steps">
                  <div>
                    <span>01</span> IDENTIFY THE MATERIAL
                  </div>

                  <div>
                    <span>02</span> UNDERSTAND ITS PROPERTIES
                  </div>

                  <div>
                    <span>03</span> DISCOVER ITS POTENTIAL
                  </div>
                </div>
              </div>

              <div className="story-upload-panel">
                <input
                  ref={fileInput}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFile}
                  hidden
                />

                {!imagePreview ? (
                  <button
                    type="button"
                    className="story-dropzone"
                    onClick={openUpload}
                  >
                    <span className="story-upload-icon">＋</span>

                    <strong>
                      Drop your material into a new story.
                    </strong>

                    <span>CLICK TO BROWSE YOUR IMAGE</span>

                    <small>
                      JPG / PNG / WEBP — MAX 10 MB
                    </small>
                  </button>
                ) : (
                  <div className="story-preview">
                    <img
                      src={imagePreview}
                      alt="Selected material preview"
                    />

                    <div className="story-preview-overlay">
                      <span>IMAGE READY / AF—INPUT</span>

                      <button
                        type="button"
                        onClick={openUpload}
                      >
                        CHANGE IMAGE ↗
                      </button>
                    </div>
                  </div>
                )}

                {uploadError && (
                  <p className="upload-error" role="alert">
                    {uploadError}
                  </p>
                )}

                <button
                  type="button"
                  className="story-analyse-button"
                  onClick={handleAnalyse}
                  disabled={!selectedFile || isAnalysing}
                >
                  ANALYSE MATERIAL <span>↗</span>
                </button>

                <p className="story-upload-footnote">
                  YOUR IMAGE IS USED TO GENERATE A MATERIAL ANALYSIS.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* OUR APPROACH */}

        <section className="process-section" id="process">
          <div className="section-label">
            <span>OUR APPROACH</span>
            <span>FROM MATERIAL TO POSSIBILITY</span>
          </div>

          <h2>
            A new life begins
            <br />
            with a <em>new perspective.</em>
          </h2>

          <div className="process-grid">
            <article>
              <span>01</span>
              <h3>Identify</h3>
              <p>
                Understand what the material is and what
                condition it is in.
              </p>
            </article>

            <article>
              <span>02</span>
              <h3>Explore</h3>
              <p>
                Discover applications based on material
                properties and quantity.
              </p>
            </article>

            <article>
              <span>03</span>
              <h3>Transform</h3>
              <p>
                Turn a possible application into a
                considered reuse project.
              </p>
            </article>
          </div>
        </section>

        {/* FOOTER */}

<footer className="footer">
  <div className="footer-top">
    <a className="wordmark footer-wordmark" href="#home">
      AFTERFORM<span>.</span>
    </a>

    <p>THE AFTERLIFE OF WASTE MATERIALS.</p>

    <div className="footer-developer">
      <span>DESIGNED & DEVELOPED BY</span>
      <h3>ANUSHA TIWARI</h3>
    </div>
  </div>

  <div className="footer-bottom">
    <span>DESIGNED TO SEE MATERIALS DIFFERENTLY.</span>

    <a href="#home">BACK TO TOP ↑</a>

    <span>© AFTERFORM 2026</span>
  </div>
</footer>
      </main>
    </>
  );
}

export default App;
