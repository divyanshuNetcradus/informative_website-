"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Check,
  Cpu,
  Database,
  Fingerprint,
  LockKeyhole,
  Radar,
  ScanEye,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { registerGsapPlugins, isMobileViewport, isReducedMotion } from "@/lib/animations";
import { ACIS_LAYERS } from "@/components/sections/acis/acisLayersData";
import styles from "./AiSecurityPage.module.css";

const HERO_FEATURES = [
  {
    icon: Radar,
    title: "AI Threat Detection",
    description: "Intelligent identification of emerging threats.",
  },
  {
    icon: LockKeyhole,
    title: "AI Data Protection",
    description: "Protect sensitive information and AI assets.",
  },
  {
    icon: ShieldCheck,
    title: "Intelligent Security",
    description: "Strengthen security across AI environments.",
  },
] as const;

const CHALLENGES = [
  {
    icon: ShieldAlert,
    number: "01",
    title: "Manipulated prompts",
    description:
      "Prompt injection and jailbreak attempts can turn trusted model access into an unintended path to sensitive systems or information.",
    label: "MODEL INPUTS",
  },
  {
    icon: Workflow,
    number: "02",
    title: "Uncontrolled agent actions",
    description:
      "Autonomous workflows can call tools and retrieve data at speed, making clear boundaries and behavioral oversight essential.",
    label: "AGENT WORKFLOWS",
  },
  {
    icon: Database,
    number: "03",
    title: "Exposed AI data",
    description:
      "Training corpora, embeddings, model weights, and inference data can contain valuable information that needs deliberate protection.",
    label: "DATA & MODELS",
  },
  {
    icon: Cpu,
    number: "04",
    title: "Fragile AI pipelines",
    description:
      "A compromised model or connected service can affect downstream applications unless suspicious activity can be contained quickly.",
    label: "CONNECTED SYSTEMS",
  },
] as const;

const PROTECTED_ASSETS = [
  {
    icon: BrainCircuit,
    title: "Foundation models",
    description: "Model endpoints, behavior, and hosted inference.",
  },
  {
    icon: ScanEye,
    title: "Prompts & instructions",
    description: "User prompts, system prompts, and model outputs.",
  },
  {
    icon: Database,
    title: "Knowledge & training data",
    description: "RAG sources, embeddings, corpora, and model weights.",
  },
  {
    icon: Workflow,
    title: "Agents & connected tools",
    description: "Autonomous actions, retrieval, and tool execution.",
  },
  {
    icon: Fingerprint,
    title: "Identities & access",
    description: "The people and services authorized to use AI assets.",
  },
] as const;

const AI_SECURITY_CAPABILITIES = [
  {
    icon: Radar,
    step: "01",
    title: "Model & Prompt Guardrails",
    description:
      "Use real-time inspection at LLM endpoints to block prompt injection, jailbreaks, toxic outputs, and unauthorized system-prompt extraction.",
  },
  {
    icon: BrainCircuit,
    step: "02",
    title: "Behavioral Anomaly Analytics",
    description:
      "Continuously score agent actions, RAG retrieval queries, and inference patterns to identify unusual behavior and potential exfiltration.",
  },
  {
    icon: ShieldAlert,
    step: "03",
    title: "Data & Weights Protection",
    description:
      "Apply encryption, PII redaction, and tenant isolation to training corpora, embeddings, and model weights.",
  },
  {
    icon: Cpu,
    step: "04",
    title: "Automated Threat Response",
    description:
      "Use sub-second circuit breakers and predictive ACIS™ defense playbooks to isolate compromised AI pipelines before downstream impact.",
  },
] as const;

const ARCHITECTURE_LAYERS = [
  {
    icon: ScanEye,
    number: "01",
    title: "Model & prompt guardrails",
    eyebrow: "INSPECT THE INTERACTION",
    description:
      "Inspect prompts and model outputs at the LLM boundary to block prompt injection, jailbreaks, unsafe responses, and system-prompt extraction.",
    flow: ["Prompt inspection", "Model boundary", "Guarded response"],
  },
  {
    icon: Database,
    number: "02",
    title: "Data & retrieval controls",
    eyebrow: "PROTECT AI ASSETS",
    description:
      "Protect the data behind AI with encryption, PII redaction, and tenant isolation for corpora, embeddings, and model weights.",
    flow: ["RAG sources", "Data controls", "Protected context"],
  },
  {
    icon: Workflow,
    number: "03",
    title: "Agent behavior analytics",
    eyebrow: "GOVERN AUTONOMOUS ACTIONS",
    description:
      "Continuously score agent actions, retrieval queries, and inference patterns to surface behavior that could indicate misuse or exfiltration.",
    flow: ["Agent activity", "Behavior analysis", "Risk signals"],
  },
  {
    icon: ShieldCheck,
    number: "04",
    title: "Response & containment",
    eyebrow: "LIMIT DOWNSTREAM IMPACT",
    description:
      "Use sub-second circuit breakers and ACIS™ defense playbooks to isolate a compromised pipeline and contain its effects.",
    flow: ["Risk identified", "Circuit breaker", "Pipeline isolated"],
  },
] as const;

function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  inverse = false,
}: {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  inverse?: boolean;
}) {
  return (
    <div className={`${styles.sectionHeading} ${inverse ? styles.sectionHeadingInverse : ""}`}>
      <p className={styles.sectionEyebrow}>
        <span>{number}</span>
        <span aria-hidden="true" className={styles.eyebrowRule} />
        {eyebrow}
      </p>
      <h2>{title}</h2>
      <p className={styles.sectionLead}>{description}</p>
    </div>
  );
}

export function AiSecurityPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeArchitecture, setActiveArchitecture] = useState(0);
  const [activeAcisLayer, setActiveAcisLayer] = useState(0);
  const selectedArchitecture = ARCHITECTURE_LAYERS[activeArchitecture];
  const selectedAcisLayer = ACIS_LAYERS[activeAcisLayer];
  const ArchitectureIcon = selectedArchitecture.icon;

  useEffect(() => {
    const root = pageRef.current;
    if (!root || isReducedMotion()) return;

    registerGsapPlugins();
    const context = gsap.context(() => {
      const hero = root.querySelector<HTMLElement>("[data-ai-hero]");
      const heroItems = root.querySelectorAll<HTMLElement>("[data-ai-hero-reveal]");
      const robot = root.querySelector<HTMLElement>("[data-ai-robot-depth]");

      if (heroItems.length) {
        gsap.fromTo(
          heroItems,
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "opacity,visibility,transform",
          }
        );
      }

      if (hero && robot && !isMobileViewport()) {
        gsap.to(robot, {
          yPercent: 7,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      root.querySelectorAll<HTMLElement>("[data-ai-reveal-group]").forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-ai-reveal-item]");
        if (!items.length) return;

        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.58,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "opacity,visibility,transform",
            scrollTrigger: {
              trigger: group,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <div ref={pageRef} className={styles.page}>
      <section
        id="overview"
        data-ai-hero
        aria-labelledby="ai-security-title"
        className={styles.hero}
      >
        <div className={styles.heroAtmosphere} aria-hidden="true" />
        <svg
          className={styles.heroLandscape}
          viewBox="0 0 1600 520"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ai-landscape-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#9CC8D5" stopOpacity=".05" />
              <stop offset="1" stopColor="#B6DCE5" stopOpacity=".28" />
            </linearGradient>
          </defs>
          <path
            d="M0 248 110 214 204 232 340 177 430 214 558 161 673 225 790 190 934 229 1088 167 1190 214 1324 151 1450 207 1600 163v357H0Z"
            fill="url(#ai-landscape-fill)"
          />
          <path
            d="M0 326 130 282 228 300 368 249 490 301 617 238 743 298 894 260 1030 307 1184 234 1320 281 1463 226 1600 275"
            fill="none"
            stroke="#C9E6EC"
            strokeOpacity=".3"
          />
          <g fill="none" stroke="#C6E3EA" strokeOpacity=".19">
            <path d="M800 305 0 500M800 305 240 500M800 305 480 500M800 305 680 500M800 305 920 500M800 305 1120 500M800 305 1360 500M800 305 1600 500" />
            <path d="M0 355h1600M0 390h1600M0 430h1600M0 476h1600" />
          </g>
          <path d="M0 342h1600" fill="none" stroke="#F8B477" strokeOpacity=".4" />
        </svg>

        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.heroEyebrow} data-ai-hero-reveal>
              <span className={styles.heroEyebrowDot} />
              NETCRADUS AI SECURITY
            </p>
            <h1 id="ai-security-title" className={styles.heroTitle} data-ai-hero-reveal>
              Intelligence That Protects.
              <span>Security That Evolves.</span>
            </h1>
            <p className={styles.heroDescription} data-ai-hero-reveal>
              Secure your AI ecosystem with intelligent protection designed to identify
              emerging threats, safeguard AI-driven environments and strengthen digital
              trust.
            </p>
            <div className={styles.heroActions} data-ai-hero-reveal>
              <Link href="#capabilities" className={styles.primaryButton}>
                Explore AI Security
                <ArrowDown aria-hidden="true" />
              </Link>
              <Link href="/contact" className={styles.secondaryButton}>
                Talk to Our Experts
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
            <p className={styles.heroNote} data-ai-hero-reveal>
              <Sparkles aria-hidden="true" />
              Protection designed for models, data, and autonomous workflows
            </p>
          </div>

          <div className={styles.heroVisual} data-ai-hero-reveal>
            <div className={styles.robotStage} data-ai-robot-depth>
              <div className={styles.robotAura} aria-hidden="true" />
              <div className={styles.robotImageFrame}>
                <Image
                  src="/images/solutions/netcradus-ai-security-robot-cutout.png"
                  alt="White futuristic AI security robot with a glossy black face and glowing amber eyes"
                  width={736}
                  height={736}
                  priority
                  sizes="(max-width: 700px) 88vw, (max-width: 1100px) 70vw, 42vw"
                  className={styles.robotImage}
                />
                <span className={`${styles.eyeGlow} ${styles.eyeGlowLeft}`} aria-hidden="true" />
                <span className={`${styles.eyeGlow} ${styles.eyeGlowRight}`} aria-hidden="true" />
              </div>
              <div className={styles.robotHalo} aria-hidden="true" />
            </div>

            <div className={styles.heroFeatureRail}>
              {HERO_FEATURES.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <article
                    className={styles.heroFeature}
                    key={feature.title}
                    data-ai-hero-reveal
                  >
                    <span className={styles.featureIcon}>
                      <Icon aria-hidden="true" />
                    </span>
                    <div>
                      <p className={styles.featureIndex}>CAPABILITY 0{index + 1}</p>
                      <h2>{feature.title}</h2>
                      <p className={styles.featureDescription}>{feature.description}</p>
                    </div>
                    <ArrowUpRight className={styles.featureArrow} aria-hidden="true" />
                  </article>
                );
              })}
              <p className={styles.illustrativeNote}>
                Illustrative capabilities — not a live operational feed
              </p>
            </div>
          </div>
        </div>
        <a className={styles.scrollCue} href="#challenge" aria-label="Scroll to AI security challenges">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown aria-hidden="true" />
        </a>
        <div className={styles.heroCornerMark} aria-hidden="true">
          <span>01</span>
          <span className={styles.cornerRule} />
          <span>AI SECURITY</span>
        </div>
      </section>

      <section
        id="challenge"
        aria-labelledby="challenge-title"
        className={`${styles.section} ${styles.challengeSection}`}
      >
        <div className={styles.sectionInner}>
          <SectionHeading
            number="02"
            eyebrow="THE AI SECURITY CHALLENGE"
            title="New intelligence brings new responsibilities."
            description="AI systems connect prompts, models, data, and autonomous tools. Protecting the full chain means understanding how each part can be misused or exposed."
          />
          <div className={styles.challengeGrid} data-ai-reveal-group>
            {CHALLENGES.map((challenge) => {
              const Icon = challenge.icon;
              return (
                <article className={styles.challengeCard} key={challenge.number} data-ai-reveal-item>
                  <div className={styles.cardTopline}>
                    <span>{challenge.number}</span>
                    <Icon aria-hidden="true" />
                  </div>
                  <p className={styles.cardLabel}>{challenge.label}</p>
                  <h3>{challenge.title}</h3>
                  <p className={styles.cardDescription}>{challenge.description}</p>
                  <span className={styles.cardUnderline} aria-hidden="true" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="protection"
        aria-labelledby="protection-title"
        className={`${styles.section} ${styles.protectionSection}`}
      >
        <div className={`${styles.sectionInner} ${styles.protectionLayout}`}>
          <div>
            <SectionHeading
              number="03"
              eyebrow="WHAT WE PROTECT"
              title="Guard the whole AI ecosystem."
              description="Protection extends beyond a model endpoint. Netcradus focuses on the data, identities, prompts, and connected actions that make AI useful."
            />
            <ul className={styles.protectedList}>
              {PROTECTED_ASSETS.map((asset) => {
                const Icon = asset.icon;
                return (
                  <li key={asset.title} className={styles.protectedItem}>
                    <span className={styles.protectedIcon}>
                      <Icon aria-hidden="true" />
                    </span>
                    <span>
                      <strong>{asset.title}</strong>
                      <span>{asset.description}</span>
                    </span>
                    <Check aria-hidden="true" className={styles.protectedCheck} />
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={styles.protectionVisual} aria-hidden="true">
            <div className={styles.protectionGrid} />
            <div className={`${styles.orbit} ${styles.orbitOuter}`} />
            <div className={`${styles.orbit} ${styles.orbitMiddle}`} />
            <div className={`${styles.orbit} ${styles.orbitInner}`} />
            <div className={styles.protectionCore}>
              <BrainCircuit />
              <span>AI ECOSYSTEM</span>
            </div>
            <span className={`${styles.orbitNode} ${styles.orbitNodeOne}`}><Database /></span>
            <span className={`${styles.orbitNode} ${styles.orbitNodeTwo}`}><LockKeyhole /></span>
            <span className={`${styles.orbitNode} ${styles.orbitNodeThree}`}><Bot /></span>
            <span className={`${styles.orbitNode} ${styles.orbitNodeFour}`}><Fingerprint /></span>
            <span className={`${styles.orbitLabel} ${styles.orbitLabelOne}`}>MODEL</span>
            <span className={`${styles.orbitLabel} ${styles.orbitLabelTwo}`}>DATA</span>
            <span className={`${styles.orbitLabel} ${styles.orbitLabelThree}`}>AGENTS</span>
            <span className={`${styles.orbitLabel} ${styles.orbitLabelFour}`}>IDENTITY</span>
            <div className={styles.visualCaption}>CONNECTED. CONTEXTUAL. PROTECTED.</div>
          </div>
        </div>
      </section>

      <section
        id="capabilities"
        aria-labelledby="capabilities-title"
        className={`${styles.section} ${styles.capabilitiesSection}`}
      >
        <div className={styles.sectionInner}>
          <SectionHeading
            number="04"
            eyebrow="OUR AI SECURITY CAPABILITIES"
            title="Practical protection across the AI lifecycle."
            description="From the first prompt to autonomous response, apply clear security controls to the systems and assets your AI depends on."
          />
          <div className={styles.capabilityGrid} data-ai-reveal-group>
            {AI_SECURITY_CAPABILITIES.map((capability) => {
              const Icon = capability.icon;
              return (
                <article
                  className={styles.capabilityCard}
                  key={capability.step}
                  data-ai-reveal-item
                >
                  <div className={styles.capabilityCardTop}>
                    <span className={styles.capabilityIcon}>
                      <Icon aria-hidden="true" />
                    </span>
                    <span className={styles.capabilityNumber}>{capability.step}</span>
                  </div>
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                  <span className={styles.capabilityAccent} aria-hidden="true" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="architecture"
        aria-labelledby="architecture-title"
        className={`${styles.section} ${styles.architectureSection}`}
      >
        <div className={styles.sectionInner}>
          <SectionHeading
            number="05"
            eyebrow="INTELLIGENT SECURITY ARCHITECTURE"
            title="Security that follows the AI interaction."
            description="Explore how inspection, data protection, behavioral analysis, and response work together across an AI workflow."
          />

          <div className={styles.architectureLayout}>
            <div className={styles.architectureNav} aria-label="AI security architecture layers">
              {ARCHITECTURE_LAYERS.map((layer, index) => {
                const Icon = layer.icon;
                const isActive = index === activeArchitecture;
                return (
                  <button
                    type="button"
                    key={layer.number}
                    aria-pressed={isActive}
                    aria-controls="architecture-detail"
                    onClick={() => setActiveArchitecture(index)}
                    className={`${styles.architectureChoice} ${isActive ? styles.architectureChoiceActive : ""}`}
                  >
                    <span className={styles.architectureChoiceIcon}>
                      <Icon aria-hidden="true" />
                    </span>
                    <span>
                      <span className={styles.architectureChoiceNumber}>
                        LAYER {layer.number}
                      </span>
                      <strong>{layer.title}</strong>
                    </span>
                    <ArrowRight aria-hidden="true" className={styles.architectureChoiceArrow} />
                  </button>
                );
              })}
            </div>

            <div className={styles.architecturePanel} id="architecture-detail" aria-live="polite">
              <div className={styles.architecturePanelHeader}>
                <span className={styles.architecturePanelLabel}>
                  <span />
                  {selectedArchitecture.eyebrow}
                </span>
                <span className={styles.architecturePanelNumber}>
                  {selectedArchitecture.number} / 04
                </span>
              </div>
              <div className={styles.architectureFlow}>
                {selectedArchitecture.flow.map((step, index) => (
                  <div className={styles.flowStep} key={step}>
                    <span className={styles.flowStepNumber}>0{index + 1}</span>
                    <span>{step}</span>
                  </div>
                ))}
                <span className={styles.flowConnector} aria-hidden="true" />
                <span className={`${styles.flowConnector} ${styles.flowConnectorSecond}`} aria-hidden="true" />
              </div>
              <div className={styles.architectureDetail}>
                <span className={styles.architectureDetailIcon}>
                  <ArchitectureIcon aria-hidden="true" />
                </span>
                <div>
                  <h3>{selectedArchitecture.title}</h3>
                  <p>{selectedArchitecture.description}</p>
                </div>
              </div>
              <p className={styles.architectureDisclaimer}>
                Illustrative architecture concept — not a live deployment or telemetry feed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="acis"
        aria-labelledby="acis-title"
        className={`${styles.section} ${styles.acisSection}`}
      >
        <div className={`${styles.sectionInner} ${styles.acisLayout}`}>
          <div className={styles.acisCopy}>
            <SectionHeading
              number="06"
              eyebrow="THE AUTONOMOUS DEFENCE PLATFORM"
              title="A wider immune system for cyber defence."
              description="ACIS™ — the Netcradus Autonomous Cyber Immune System — unites five complementary layers to support intelligent detection, response, validation, and coordination."
              inverse
            />
            <Link href="/products/acis" className={styles.acisLink}>
              Explore the ACIS™ platform
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.acisPanel}>
            <div className={styles.acisPanelHeading}>
              <span className={styles.acisPanelMark}><Sparkles aria-hidden="true" /></span>
              <span>
                <span>NETCRADUS PLATFORM</span>
                <strong>ACIS™ FIVE-LAYER ARCHITECTURE</strong>
              </span>
            </div>
            <div className={styles.acisLayerList} aria-label="ACIS architecture layers">
              {ACIS_LAYERS.map((layer, index) => {
                const isActive = index === activeAcisLayer;
                return (
                  <button
                    type="button"
                    key={layer.id}
                    aria-pressed={isActive}
                    aria-controls="acis-layer-detail"
                    onClick={() => setActiveAcisLayer(index)}
                    className={`${styles.acisLayer} ${isActive ? styles.acisLayerActive : ""}`}
                  >
                    <span className={styles.acisLayerCode}>{layer.code}</span>
                    <span className={styles.acisLayerName}>{layer.name}</span>
                    <ArrowUpRight aria-hidden="true" />
                  </button>
                );
              })}
            </div>
            <div className={styles.acisLayerDetail} id="acis-layer-detail" aria-live="polite">
              <span>{selectedAcisLayer.eyebrow}</span>
              <h3>{selectedAcisLayer.name}</h3>
              <p>{selectedAcisLayer.description}</p>
            </div>
            <p className={styles.acisDisclaimer}>
              The five layers shown are the verified ACIS™ architecture.
            </p>
          </div>
        </div>
      </section>

      <section
        id="contact"
        aria-labelledby="final-cta-title"
        className={styles.finalCta}
      >
        <div className={styles.finalCtaGlow} aria-hidden="true" />
        <div className={styles.finalCtaInner}>
          <p className={styles.finalCtaEyebrow}>07 · MOVE FORWARD WITH CONFIDENCE</p>
          <h2 id="final-cta-title">Secure Your AI Future with Netcradus.</h2>
          <p>
            Build a stronger foundation for the models, data, and AI-driven workflows
            your organization depends on.
          </p>
          <Link href="/contact" className={styles.finalCtaButton}>
            Get in Touch
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.finalCtaFootnote}>
          <span>NETCRADUS AI SECURITY</span>
          <span>PROTECTION THAT EVOLVES</span>
        </div>
      </section>
    </div>
  );
}
