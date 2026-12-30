export interface PageInfo {
  readonly path: string;
  readonly title: string;
  readonly description: string;
  readonly priority: number;
  readonly changeFrequency:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  readonly lastModified?: string;
  /**
   * Per-locale path overrides. When a locale diverges from the canonical
   * `path` (for example when a slug has been translated), list its
   * locale-specific path here. Locales absent from this map fall back to
   * `path`. The keys are locale codes (e.g. "fr", "en").
   */
  readonly pathsByLocale?: Readonly<Record<string, string>>;
  /**
   * Locales that actually have content for this page, used by the sitemap
   * and by `createPageMetadata` (hreflang alternates). Defaults to
   * `["fr", "en"]` when omitted. Only add "es" once a real ES translation
   * exists for the page -- listing a locale without content produces a
   * broken hreflang/sitemap entry pointing at a 404 (cf. EPIC
   * i18n-espagnol-2026-05).
   */
  readonly localesAvailable?: ReadonlyArray<string>;
}

const ES_INFRA_LOCALES = ["fr", "en", "es"] as const;

export const SITE_PAGES: ReadonlyArray<PageInfo> = [
  {
    path: "/",
    title: "Maîtrisez Claude Code",
    description:
      "Le guide de référence gratuit pour maîtriser Claude Code. MCP, Skills, Prompting avancé, pour développeurs et non-développeurs.",
    priority: 1,
    changeFrequency: "weekly",
    // Mise a jour RG-30 : la landing a ete remaniee en RG-18 (hero split,
    // typo display-1) et completee en RG-32 (CodexStatsBand, RecentArticles).
    lastModified: "2026-04-30",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/getting-started",
    title: "Premiers pas avec Claude Code",
    description:
      "Guide complet pour installer, configurer et utiliser Claude Code. De zéro à votre premier projet en quelques minutes.",
    priority: 0.9,
    changeFrequency: "monthly",
    lastModified: "2026-03-09",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/getting-started/prerequisites-zero",
    title: "Pré-requis pour grands débutants",
    description:
      "Vous n’avez jamais utilisé un terminal ? Cette page explique en langage humain : terminal, Node.js, clé API, npm et intelligence artificielle.",
    priority: 0.9,
    changeFrequency: "monthly",
    lastModified: "2026-03-11",
  },
  {
    path: "/getting-started/what-is-claude-code",
    title: "Qu’est-ce que Claude Code ?",
    description:
      "Découvrez Claude Code, l’assistant IA en ligne de commande d’Anthropic. Comprenez ce qui le différencie de Copilot ou Cursor.",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-05-27",
  },
  {
    path: "/getting-started/installation",
    title: "Prérequis et installation de Claude Code",
    description:
      "Installez Claude Code en quelques minutes : Node.js 18+, npm, authentification API key ou Max, et résolution des erreurs courantes.",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-05-27",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/getting-started/environment-setup",
    title: "Configuration de l’environnement Claude Code",
    description:
      "Configurez Claude Code : variable d’environnement API key, fichier settings.json, fichier CLAUDE.md, permissions et sécurité.",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-05-27",
  },
  {
    path: "/getting-started/first-project",
    title: "Premier projet avec Claude Code",
    description:
      "Tutoriel concret : créez votre premier site web avec Claude Code en 5 minutes. Exemples de prompts et bonnes pratiques.",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-05-27",
  },
  {
    path: "/getting-started/templates-starter-kits",
    title: "Templates et starter kits Claude Code",
    description:
      "Tour des stacks opinionated 2026 : gstack, claude-code-templates, SuperClaude_Framework, get-shit-done. Comment choisir selon ton profil.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-05-12",
  },
  {
    path: "/getting-started/faq-beginner",
    title: "FAQ débutants : Questions fréquentes sur Claude Code",
    description:
      "Réponses honnêtes aux questions les plus courantes des débutants : sécurité, vie privée, coûts, différence avec ChatGPT, prérequis techniques.",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-03-11",
  },
  {
    path: "/glossary",
    title: "Glossaire IA & Claude Code",
    description:
      "Plus de 40 termes techniques de l’IA et du développement web expliqués en langage humain, avec des analogies concrètes. Terminal, API, Git, npm, Docker et bien plus.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-03-11",
  },
  {
    path: "/mcp",
    title: "Les MCP pour Claude Code",
    description:
      "Decouvrez les MCP (Model Context Protocol) pour connecter Claude Code a vos outils favoris : GitHub, Slack, Gmail, bases de donnees et plus encore.",
    priority: 0.9,
    changeFrequency: "monthly",
    lastModified: "2026-03-09",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/mcp/what-are-mcps",
    title: "MCP Claude Code : Model Context Protocol expliqué en 5 minutes",
    description:
      "Model Context Protocol (MCP) Claude Code expliqué en 5 minutes : architecture, exemples concrets, et différences avec plugins et skills. Démarrage rapide.",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-05-09",
  },
  {
    path: "/mcp/setup",
    title: "Installer et configurer un MCP",
    description:
      "Guide complet pour installer, configurer et déboguer un MCP dans Claude Code. Fichier .mcp.json, commande claude mcp add, et résolution des problèmes courants.",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-03-09",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/mcp/best-productivity",
    title: "Top MCP productivité",
    description:
      "Les meilleurs MCP pour booster votre productivité avec Claude Code : Figma, Lighthouse, Gmail, Slack et Google Calendar.",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-03-09",
  },
  {
    path: "/mcp/best-development",
    title: "Top MCP développement",
    description:
      "Les meilleurs MCP pour le développement avec Claude Code : Context7, Sentry, Linear, PostgreSQL/Supabase et GitHub.",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-03-09",
  },
  {
    path: "/mcp/best-design",
    title: "Top MCP design & UI",
    description:
      "Les meilleurs MCP pour le design et l’UI avec Claude Code : Playwright, Chrome DevTools, 21st.dev Magic et Puppeteer.",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-03-09",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/mcp/first-workflow",
    title: "Créer son premier workflow MCP",
    description:
      "Tutoriel pas à pas pour combiner Context7, GitHub et Playwright dans un workflow MCP complet.",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-03-09",
  },
  {
    path: "/mcp/securite-mcp",
    pathsByLocale: { en: "/mcp/mcp-security" },
    title: "Sécuriser les MCP Claude Code : dangers réels et checklist",
    description:
      "Guide sécurité MCP Claude Code : prompt injection, exfiltration de données, supply chain, permissions. Checklist actionnable contre les risques réels en prod.",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-05-09",
  },
  {
    path: "/mcp/create-mcp-typescript",
    title: "Créer un MCP Server en TypeScript",
    description:
      "Tutoriel complet pour créer votre propre MCP Server avec le SDK TypeScript : tools, resources, prompts, test local et intégration Claude Code.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/mcp/create-mcp-python",
    title: "Créer un MCP Server en Python",
    description:
      "Tutoriel pour créer un MCP Server avec le SDK Python : décorateurs, tools, resources et test avec uvx.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/mcp/advanced-protocol",
    title: "Protocole MCP avancé : transports et architecture",
    description:
      "Spécification JSON-RPC 2.0, transports stdio/SSE/HTTP, capabilities negotiation, sécurité et debugging des MCP.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/mcp/workflow-design-playwright",
    title: "Designer avec Claude Code et Playwright MCP : workflow",
    description:
      "Workflow pas à pas pour valider un composant Claude Code avec Playwright MCP : screenshots multi-viewport, critique, itération et contrôle a11y.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-06-03",
  },
  {
    path: "/mcp/comfyui-mcp-local",
    title: "ComfyUI MCP local : générer des images sur ton GPU",
    description:
      "Tutoriel pour brancher ComfyUI à Claude Code via MCP, générer des images en local sur ton GPU, installer Flux Schnell et débugger les erreurs CUDA/OOM.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-06-04",
  },
  {
    path: "/mcp/comfyui-workflow-piloting",
    title: "Piloter un workflow ComfyUI JSON depuis Claude Code",
    description:
      "Tutoriel pour exposer un workflow ComfyUI exporté en JSON via un outil MCP custom et le faire éditer dynamiquement par Claude Code (sampler, ControlNet).",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-06-04",
  },
  {
    path: "/skills",
    title: "Les Skills Claude Code",
    description:
      "Apprenez à utiliser et créer des Skills pour Claude Code. Automatisez vos workflows, ajoutez des capacités et enseignez de nouveaux talents à votre assistant IA.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-03-10",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/prompting",
    title: "Prompting Claude Code : 5 principes + templates pour bons prompts",
    description:
      "Maîtriser le prompting Claude Code : 5 principes fondamentaux, templates copiables, erreurs courantes et techniques avancées pour des résultats parfaits.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-05-09",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/prompting/basics",
    title: "Les bases du prompting avec Claude Code",
    description:
      "Apprenez les fondamentaux du prompting avec Claude Code. Structure d’un bon prompt, 5 principes clés, exemples avant/après et erreurs de débutants à éviter.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-10",
  },
  {
    path: "/prompting/directives",
    title: "Les directives qui font la différence",
    description:
      "Maîtrisez les directives avancées de prompting : rôles, contraintes, formats de sortie, patterns DO/DON’T et instructions système pour cadrer Claude Code efficacement.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-10",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/prompting/templates",
    title: "Templates de prompts par métier",
    description:
      "Templates de prompts prêts à l’emploi pour développeurs web, mobile, backend, DevOps, designers et rédacteurs. Copiez, adaptez et utilisez directement avec Claude Code.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-10",
  },
  {
    path: "/prompting/mistakes",
    title: "Erreurs courantes à éviter",
    description:
      "Les 10 erreurs les plus fréquentes en prompting avec Claude Code. Pour chaque erreur : description, impact, correction et exemples concrets de mauvais vs bon prompt.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-10",
  },
  {
    path: "/prompting/claude-md",
    title: "Le guide complet CLAUDE.md",
    description:
      "Tout sur le fichier CLAUDE.md : rôle, structure, bonnes pratiques, commande /init, différences avec settings.json et .claude/rules/. Exemples réels et recommandations.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-10",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/prompting/advanced",
    title: "Prompting avancé et multi-agents",
    description:
      "Techniques avancées de prompting : patterns par use case (debugging, refactoring, code review, migration, TDD), chain-of-thought, few-shot et orchestration multi-agents.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-11",
  },
  {
    path: "/prompting/context-management",
    title: "Gestion du contexte et fenêtre de 200K tokens",
    description:
      "Maîtrisez la fenêtre de contexte de Claude Code : 200K tokens, commande /compact, stratégies pour les gros projets, CLAUDE.md comme mémoire persistante et suivi des coûts.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-11",
  },
  {
    path: "/prompting/thinking-and-planning",
    title: "Extended Thinking et Plan Mode",
    description:
      "Maîtrisez l'Extended Thinking et le Plan Mode de Claude Code. Activation, cas d'usage, chain-of-thought, différences entre Haiku, Sonnet et Opus, impact sur les coûts.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-06-30",
  },
  {
    path: "/prompting/chaining-and-agents",
    title: "Prompt chaining et orchestration multi-agents",
    description:
      "Maîtrisez le prompt chaining et l'orchestration multi-agents avec Claude Code. 3 exemples complets, architectures fan-out/fan-in, pipeline séquentiel et configuration d'agents.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-11",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/prompting/non-dev-prompting",
    title: "Prompting pour non-développeurs",
    description:
      "20+ templates de prompts pour non-développeurs : communication professionnelle, analyse de documents, création de contenu, organisation. Copiez et utilisez directement.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-11",
  },
  {
    path: "/prompting/context-rot",
    title: "Context rot : pourquoi 1M de tokens ne valent pas 1M de tokens utiles",
    description:
      "La qualité du contexte Claude Code s'effondre par paliers. Comprendre la dumb zone, utiliser /compact dirigé, préférer le rewind à la correction, et le pattern test-time compute.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-06-30",
  },
  {
    path: "/future",
    title: "Vision & Futur de l'IA",
    description:
      "L'avenir de l'IA est deja la. Decouvrez comment vous preparer, les tendances a suivre, et la roadmap de The Claude Codex.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/future/why-ai-matters",
    title: "L'IA et les métiers du développement",
    description:
      "Comment l'intelligence artificielle transforme concrètement le quotidien des développeurs. Opportunités par profil, exemples avant/après, et ce qui ne changera pas.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/future/trends-2026",
    title: "10 tendances IA coding 2026 : agents, MCP, multimodal, IDE IA",
    description:
      "Les 10 tendances IA coding qui façonnent 2026 : agents autonomes, MCP devenu standard, multimodalité, IDE IA, évolution du métier de dev. Rapport complet.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-05-09",
  },
  {
    path: "/future/roadmap",
    title: "Roadmap du projet The Claude Codex",
    description:
      "Ce qui a été fait, ce qui arrive, et comment contribuer. La feuille de route du guide de référence francophone pour Claude Code.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/content",
    title: "Contenus éditoriaux",
    description:
      "Tous les articles et guides éditoriaux du Claude Codex sur Claude Code, la sécurité, l’architecture, le DevSecOps et le prompting.",
    priority: 0.6,
    changeFrequency: "weekly",
    lastModified: "2026-12-30",
  },
  {
    path: "/plugins",
    title: "Plugins : Etendez les capacites de Claude Code",
    description:
      "Decouvrez les plugins Claude Code pour enrichir votre assistant IA. Agents specialises, design, securite, qualite, installez les meilleurs plugins du marketplace.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-03-09",
  },
  {
    path: "/plugins/what-are-plugins",
    title: "Comprendre les plugins Claude Code",
    description:
      "Qu’est-ce qu’un plugin Claude Code ? Architecture, marketplace, différences avec les MCP et Skills, et comparaison avec les extensions VS Code.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-09",
  },
  {
    path: "/plugins/setup",
    title: "Installer et configurer les plugins Claude Code : guide complet",
    description:
      "Installer, configurer et organiser des plugins Claude Code : skills, agents, règles. Hooks, système d'événement et bonnes pratiques pour packs communautaires.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-05-09",
  },
  {
    path: "/plugins/best-essential",
    title: "Top plugins essentiels 2026",
    description:
      "Les plugins Claude Code incontournables en 2026 : Everything Claude Code, Context7, Prompt Improver, Repomix et Ralph Loop.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-04-23",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/plugins/best-design",
    title: "10 extensions design pour Claude Code : agents, MCP, skills UI",
    description:
      "Top extensions Claude Code pour design et frontend : agent Frontend Design, MCP Playwright, 21st.dev Magic. Installation et cas d'usage.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-05-09",
  },
  {
    path: "/plugins/best-security",
    title: "Plugins sécurité & qualité",
    description:
      "Les meilleurs plugins Claude Code pour la sécurité et la qualité du code : Security Guidance, Code Review, AgentShield et TDD Guide.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-09",
  },
  {
    path: "/skills/what-are-skills",
    title: "Qu’est-ce qu’un Skill Claude Code ?",
    description:
      "Les Skills Claude Code expliqués : workflows Markdown réutilisables déclenchés par slash commands. Fonctionnement, création, et différences avec les MCP et plugins.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-06-02",
  },
  {
    path: "/skills/best-skills",
    title: "Top 6 Skills Claude Code 2026 : TDD, Code Review, Frontend, Plan",
    description:
      "Les 6 meilleurs Skills Claude Code 2026 : TDD Guide, Code Reviewer, Frontend Design, Plan, E2E Testing, Security Review. Installation et exemples copiables.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-06-03",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/skills/find-skills",
    title: "find-skills : trouver et installer le bon skill Claude Code",
    description:
      "Le méta-skill #1 sur skills.sh (1.6M installs en 2026) qui apprend à Claude Code à trouver, vérifier et installer le bon skill via npx skills.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-06-02",
  },
  {
    path: "/skills/claude-council",
    title: "Claude Council : faire délibérer plusieurs IA",
    description:
      "Le pattern LLM Council de Karpathy adapté à Claude : faire délibérer plusieurs IA, review croisée anonyme, synthèse d'un Chairman, et un générateur de prompt.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-06-02",
  },
  {
    path: "/skills/impeccable",
    title: "Impeccable : le skill design qui donne du vocabulaire visuel à Claude Code",
    description:
      "Skill Apache 2.0 de Paul Bakaus avec 23 commandes design (/polish, /audit, /typeset…) et 27 règles anti-patterns pour élever la qualité visuelle des sorties Claude Code.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-06-03",
  },
  {
    path: "/skills/huashu-design",
    title: "Huashu Design : skill de prototypage HTML Claude Code",
    description:
      "Huashu Design, le skill MIT de Huasheng (花叔) qui génère prototypes HTML cliquables, decks PPTX et animations MP4 depuis Claude Code. Vérifié juin 2026.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-06-03",
  },
  {
    path: "/skills/create-custom",
    title: "Créer un Skill custom pas à pas",
    description:
      "Guide complet pour créer vos propres Skills Claude Code. Frontmatter exhaustif (15 champs), progressive disclosure en sous-fichiers, embed !command, paths globs pour monorepos.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-04-26",
  },
  {
    path: "/skills/comparison",
    title: "Skills vs MCP vs Plugins Claude Code : comparatif 2026",
    description:
      "Skills, MCP ou Plugins Claude Code : quand utiliser quoi. Comparatif détaillé avec exemples concrets, combinaisons recommandées et FAQ. Décidez en 5 min.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-05-09",
  },
  {
    path: "/agents",
    title: "Agents & Subagents : Orchestrez des workflows complexes avec Claude Code",
    description:
      "Découvrez les agents et subagents Claude Code. Créez des agents spécialisés, orchestrez des workflows multi-agents et automatisez vos processus de développement.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-03-10",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/agents/what-are-agents",
    title: "Agents Claude Code : comprendre subagents et workflows autonomes",
    description:
      "Comprendre les agents Claude Code et subagents : architecture, types disponibles, exemples concrets et orchestration de workflows multi-étapes en autonomie.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-05-09",
  },
  {
    path: "/agents/create-subagent",
    title: "Créer un subagent spécialisé",
    description:
      "Guide complet pour créer des agents custom dans Claude Code. Frontmatter exhaustif (16 champs), focus sur effort, background, isolation worktree, initialPrompt et hooks par agent.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-06-04",
  },
  {
    path: "/agents/agent-teams",
    title: "Agent Teams : le guide complet",
    description:
      "Découvrez Agent Teams, la fonctionnalité expérimentale de Claude Code pour faire collaborer plusieurs agents sur un même projet. Configuration, cas d’usage et limites.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-10",
  },
  {
    path: "/agents/best-agents",
    title: "Top agents par cas d’usage",
    description:
      "Les meilleurs agents Claude Code classés par catégorie : développement, architecture, sécurité, tests et maintenance. Description, quand les utiliser et exemples d’invocation.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-05-10",
  },
  {
    path: "/agents/orchestration",
    title: "Orchestration multi-agents avancée",
    description:
      "Patterns d’orchestration pour combiner plusieurs agents Claude Code : séquentiel, parallèle, pipeline, split-role. Gestion du contexte, worktrees et bonnes pratiques.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-06-04",
  },
  {
    path: "/agents/orchestration-patterns",
    title: "Patterns d'orchestration : Command, Agent et Skill",
    description:
      "Le triangle Command/Agent/Skill, le pattern fetch/render, l'Execution Contract et la tool allowlist défensive pour structurer un workflow Claude Code clair et auditable.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-04-26",
  },
  {
    path: "/agents/agent-sdk",
    title: "Agent SDK Claude Code : créer des agents en TypeScript et Python",
    description:
      "Construire des agents Claude Code avec l'Agent SDK : API, TypeScript et Python, monitoring, déploiement. Comparaison avec les subagents natifs.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-05-09",
  },
  {
    path: "/agents/performance-limits",
    title: "Performance et limites des agents",
    description:
      "Coûts en tokens, profondeur de récursion, gestion d’erreurs et timeouts. Stratégies de retry et bonnes pratiques production pour les agents Claude Code.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/agents/agent-generation-assets",
    title: "Agent Claude qui génère et publie tes assets visuels",
    description:
      "Tutoriel pour bâtir un agent Claude SDK qui génère des images via Flux/Replicate, optimise en WebP et upload. Architecture, code TypeScript et Python, coûts.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-06-30",
  },
  {
    path: "/use-cases",
    title: "Claude Code pour tous : cas d’usage concrets",
    description:
      "Des exemples pratiques de Claude Code pour non-développeurs. Cas d’usage business, histoires de réussite et tutoriels sans code.",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/use-cases/business",
    title: "Cas d’usage business : 8 exemples concrets",
    description:
      "8 cas d’usage professionnels de Claude Code pour non-développeurs : email, résumé, analyse de données, présentation, planning, post LinkedIn, rapport et veille.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/use-cases/success-stories",
    title: "Histoires de réussite : des non-développeurs racontent",
    description:
      "4 professionnels non-développeurs partagent comment Claude Code a transformé leur quotidien. Marketing, RH, finance et gestion de projet.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/use-cases/no-code",
    title: "Tutoriels sans code : automatiser ses tâches courantes",
    description:
      "3 tutoriels pas à pas pour automatiser un rapport, créer un template email et générer une présentation, le tout sans écrire une seule ligne de code.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/use-cases/ia-generative-creative",
    title: "Claude Code + IA générative : un workflow créatif moderne",
    description:
      "Intégrer la génération d'images IA dans ton flow Claude Code. 4 patterns (MCP local, MCP cloud, Agent SDK, Skill) comparés sur latence, coût et contrôle.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-06-30",
  },
  {
    path: "/ecosystem",
    title: "Écosystème Claude Code : repos, skills, plugins, MCP",
    description:
      "Le hub francophone de l’écosystème Claude Code. Top repos GitHub, awesome skills, plugins officiels Anthropic et serveurs MCP soigneusement curés.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-05-11",
  },
  {
    path: "/ecosystem/top-repos-github",
    title: "Top repos GitHub pour Claude Code (mai 2026)",
    description:
      "25 repos GitHub triés sur le volet qui font avancer l’écosystème Claude Code : harness, awesome lists, mémoire, optimisation tokens, multi-agents, plugins.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-05-11",
  },
  {
    path: "/ecosystem/awesome-skills",
    title: "Awesome Claude Skills : la sélection 2026",
    description:
      "Les skills publics qui valent vraiment l’installation : packs complets, skills uniques (mémoire, tokens, marketing), skills design pro et awesome lists.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-05-11",
  },
  {
    path: "/ecosystem/awesome-plugins",
    title: "Awesome Claude Plugins : marketplace officielle + écosystème community",
    description:
      "Plugins Claude Code à connaître : marketplace officielle Anthropic, plugins community à fort impact (claude-hud, compound-engineering, claudian), marketplaces alternatives.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-05-11",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/ecosystem/awesome-mcp-servers",
    title: "Awesome MCP Servers : la curation par catégorie (mai 2026)",
    description:
      "Les serveurs MCP à brancher à Claude Code : awesome lists, dev tools (GitHub, Chrome DevTools, Playwright), data, frameworks builders, automation. Données vérifiées 2026-05-11.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-05-11",
  },
  {
    path: "/enterprise",
    title: "Claude Code en entreprise",
    description:
      "Déployer Claude Code dans votre organisation : sécurité, conformité RGPD, plan d’adoption, calculateur TCO, gouvernance et FAQ enterprise.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/enterprise/security-compliance",
    title: "Sécurité et conformité : Claude Code en entreprise",
    description:
      "Protection des données, RGPD, AI Act européen, certifications Anthropic et bonnes pratiques de sécurité pour déployer Claude Code en entreprise.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/enterprise/team-adoption",
    title: "Guide d’adoption d’équipe : Claude Code en entreprise",
    description:
      "Plan en 4 phases pour déployer Claude Code dans votre organisation : préparation, pilote, déploiement et optimisation continue.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/enterprise/tco-calculator",
    title: "Calculateur de coût total (TCO) : Claude Code en entreprise",
    description:
      "Estimez le coût de Claude Code pour votre équipe : comparatif des plans, ROI, et comparaison avec Copilot Enterprise et Cursor Business.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/enterprise/faq",
    title: "FAQ Claude Code Enterprise : sécurité, prix, données, conformité",
    description:
      "FAQ Claude Code en entreprise : sécurité, conformité, prix, formation, propriété intellectuelle, support. Réponses concrètes pour déployer à l'échelle.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-05-09",
  },
  {
    path: "/enterprise/governance",
    title: "Gouvernance et rôles : Claude Code en entreprise",
    description:
      "Définissez les permissions, les rôles et les règles pour un déploiement Claude Code structuré : audit, gestion centralisée des configs et politiques de mise à jour.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/advanced",
    title: "Utilisation avancée de Claude Code",
    description:
      "Hooks, mode headless, intégration CI/CD, multi-provider et configuration enterprise. Maîtrisez les fonctionnalités avancées de Claude Code.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-03-11",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/advanced/hooks",
    title: "Système de Hooks : Claude Code",
    description:
      "Automatisez vos workflows avec les 32 événements de hooks Claude Code. PreToolUse, SubagentStart, WorktreeCreate, ChannelMessage. Auto-format, notifications Slack, audit log et patterns avancés.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-04-26",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/advanced/headless-ci",
    title: "Mode Headless et CI/CD : Claude Code",
    description:
      "Utilisez Claude Code en mode non-interactif dans vos pipelines. GitHub Actions, GitLab CI, pre-commit hooks et bonnes pratiques de sécurité.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-11",
  },
  {
    path: "/advanced/multi-provider",
    title: "Multi-provider et Enterprise : Claude Code",
    description:
      "Configurez Claude Code avec AWS Bedrock, Google Vertex AI ou un proxy OpenAI-compatible. Gestion des credentials, sélection de modèle par tâche et configuration enterprise.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-06-30",
  },
  {
    path: "/advanced/mcp-profiles",
    title: "Profils MCP : un Claude par mission",
    description:
      "Créez des profils spécialisés (SEO, UX, sécurité, dev) en combinant .mcp.json, CLAUDE.md et des alias shell. Chaque mission a son propre Claude.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-04-12",
  },
  {
    path: "/advanced/ultraplan",
    title: "Ultraplan : planifier dans le cloud",
    description:
      "Lancez un plan depuis votre CLI, affinez-le sur Claude Code web avec commentaires inline, puis exécutez-le dans le cloud ou en local.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-04-12",
  },
  {
    path: "/advanced/rpi-workflow",
    title: "RPI Workflow : Research, Plan, Implement avec validation gates",
    description:
      "Méthodologie en trois phases pour les features complexes : structure feature-folder, six subagents spécialisés (PM, UX, eng, CTO advisor), validation humaine entre chaque phase.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-04-26",
  },
  {
    path: "/advanced/cross-model-workflow",
    title: "Cross-Model Workflow : faire reviewer Claude par un autre modèle",
    description:
      "Split tmux entre Claude Code et Codex CLI ou Gemini. Pattern test-time compute, format des Codex Findings sans réécriture, et limites concrètes du workflow multi-modèles.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-04-26",
  },
  {
    path: "/advanced/methodologies-ecosystem",
    title: "Écosystème des méthodologies Claude Code : Superpowers, BMAD, Spec Kit",
    description:
      "Panorama des grandes méthodologies open-source qui structurent les workflows Claude Code. Superpowers, Everything Claude Code, Spec Kit, BMAD-METHOD, OpenSpec, gstack, et comment les composer.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-04-26",
  },
  {
    path: "/advanced/memoire-persistante",
    title: "Mémoire persistante entre sessions Claude Code",
    description:
      "Comment garder le contexte d’une session Claude Code à l’autre : patterns claude-mem, graphify, hooks SessionStart, CLAUDE.md hiérarchique. Comparaison des 4 approches.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-05-11",
  },
  {
    path: "/advanced/optimisation-tokens",
    title: "Optimisation tokens et réduction des coûts Claude Code",
    description:
      "Faire baisser la facture Anthropic sans sacrifier la qualité. 5 leviers : prompt caching natif, /compact, caveman, claude-code-router, abonnement Max.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-06-30",
  },
  {
    path: "/advanced/observabilite-monitoring",
    title: "Observabilité et monitoring de Claude Code",
    description:
      "Tracer ce que fait Claude Code : OpenTelemetry natif, hooks d'événements, dashboards community (claude-hud, abtop, Agent-Monitor) et stack Grafana/Loki.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-05-12",
  },
  {
    path: "/advanced/security-review",
    title: "Commande /security-review : audit de sécurité dans Claude Code",
    description:
      "Détecter et corriger les failles SQL, XSS, secrets en clair et 7 autres familles directement depuis Claude Code, en local ou en CI via GitHub Action.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-12-30",
  },
  {
    path: "/reference",
    title: "Référence technique : Claude Code",
    description:
      "Documentation de référence complète pour Claude Code : commandes CLI, slash commands, raccourcis clavier, settings.json et variables d’environnement.",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-03-11",
  },
  {
    path: "/reference/cheatsheet",
    title: "Cheatsheet : Référence rapide Claude Code",
    description:
      "Toutes les slash commands, raccourcis clavier, fichiers de configuration et modes d’exécution de Claude Code en un seul endroit. Format dense et copiable.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-06-30",
  },
  {
    path: "/reference/cli",
    title: "CLI : Référence complète des commandes Claude Code",
    description:
      "Référence exhaustive de la commande claude : tous les flags, sous-commandes mcp/config/doctor, modes d’exécution et exemples concrets.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-06-30",
  },
  {
    path: "/reference/settings",
    title: "settings.json : Référence de configuration Claude Code",
    description:
      "Toutes les options du fichier settings.json : 3 niveaux de configuration, permissions, MCP, modèles, outils et exemples complets.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-06-30",
  },
  {
    path: "/reference/environment",
    title: "Variables d’environnement Claude Code : documentation officielle",
    description:
      "Documentation officielle des variables d’environnement Claude Code : ANTHROPIC_API_KEY, BASE_URL, AUTH_TOKEN, MODEL, proxy. Exemples shell, Docker, CI/CD.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-06-30",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/configurator",
    title: "Configurateur interactif Claude Code",
    description:
      "Générez votre configuration Claude Code sur mesure. CLAUDE.md, settings.json, .mcp.json et agents, en quelques clics.",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-03-10",
  },
  {
    path: "/personas",
    title: "Parcours personas : trouvez votre chemin",
    description:
      "Cinq parcours de lecture adaptés à votre profil. Développeur, lead technique, non-développeur, freelance ou étudiant : suivez le guide qui vous correspond.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/personas/developer",
    title: "Parcours développeur",
    description:
      "Itinéraire de lecture pour les développeurs qui veulent coder plus vite avec Claude Code. Installation, prompting, MCP, agents et techniques avancées.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/personas/team-lead",
    title: "Parcours lead technique",
    description:
      "Itinéraire pour les leads techniques et managers qui déploient Claude Code dans leur équipe. Adoption, gouvernance, sécurité, CI/CD et bonnes pratiques.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-05-10",
  },
  {
    path: "/personas/non-dev",
    title: "Parcours non-développeur",
    description:
      "Itinéraire pour les non-développeurs qui découvrent Claude Code. Pré-requis, premiers pas, cas d’usage concrets et prompting adapté.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/personas/freelance",
    title: "Parcours freelance",
    description:
      "Itinéraire pour les freelances et indépendants qui veulent maximiser leur productivité avec Claude Code. Plugins, automatisation, MCP et workflows optimisés.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/personas/student",
    title: "Parcours étudiant",
    description:
      "Itinéraire pour les étudiants qui apprennent à coder avec Claude Code. Fondamentaux, projets pratiques, bonnes pratiques et préparation professionnelle.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/limits",
    title: "Limites de Claude Code",
    description:
      "Un tour d'horizon honnête des limites de Claude Code, des comparaisons équilibrées avec Copilot et Cursor, et un guide pour savoir quand ne PAS utiliser cet outil.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/limits/known-limitations",
    title: "Limites connues de Claude Code",
    description:
      "Les contraintes réelles de Claude Code en 2026 : fenêtre de contexte, hallucinations, exécution de code, latence, coûts et support des langages.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/limits/vs-copilot",
    title: "Claude Code vs GitHub Copilot 2026 : fonctionnalités, prix, performance",
    description:
      "Agent CLI ou autocomplétion IDE en 2026 ? Comparatif complet Claude Code vs GitHub Copilot : mode agent, intégration IDE, tarifs, fenêtre de contexte, et cas d'usage où chaque outil fait vraiment la différence.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-04-23",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/limits/vs-cursor",
    title: "Claude Code vs Cursor : comparaison honnête",
    description:
      "Comparaison équilibrée entre Claude Code et Cursor. Deux approches agent, terminal vs IDE, MCP vs multi-modèle.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/limits/when-not-to-use",
    title: "Quand ne PAS utiliser Claude Code",
    description:
      "Les situations où Claude Code n'est pas le bon choix : systèmes temps réel, industries réglementées, code critique sans revue, prototypage UI.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-03-12",
  },
  {
    path: "/content/stack-design-claude-code",
    title: "Stack design Claude Code : retour après 1 mois de refonte",
    description:
      "Quels skills installer pour designer avec Claude Code en 2026 : Impeccable, UI UX Pro Max, Taste Skill, Huashu Design + Playwright MCP. Retour d'expérience daté et comparatif.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-06-03",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/agent-team-orchestration",
    title: "Orchestrer une équipe d'agents Claude comme une organisation",
    description:
      "Panorama daté des outils pour transformer des sessions Claude en équipe d'agents : Claude Code natif, Paperclip, claude-office, CrewAI et LangGraph comparés.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-06-04",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/refaire-une-card-avec-impeccable-et-playwright",
    pathsByLocale: { en: "/content/redo-a-card-with-impeccable-and-playwright" },
    title: "Refaire une card avec Impeccable et Playwright : démo",
    description:
      "Exemple Claude Code design : on reprend une vraie card du Codex et on la refait avec Impeccable et Playwright MCP, captures avant/après à l'appui.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-06-03",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/couts-reels-claude-code",
    pathsByLocale: { en: "/content/real-costs-claude-code" },
    title: "Coûts réels de Claude Code : tokens, MCP et abonnements",
    description:
      "Calcul concret des coûts Claude Code selon votre usage : prix Anthropic à jour, impact des MCP, comparatif des plans, et stratégies pour optimiser votre budget.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-06-30",
  },
  {
    path: "/content/cout-tokens-par-langue",
    pathsByLocale: { en: "/content/token-cost-by-language" },
    title: "Pourquoi vos tokens coûtent plus cher dans certaines langues",
    description:
      "À contenu égal, le nombre de tokens varie selon la langue (jusqu'à 15× d'écart selon les études). Impacts sur le coût, la latence et le contexte, et ce que ça change pour Claude Code.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-05-28",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/mythes-claude-code",
    pathsByLocale: { en: "/content/claude-code-myths" },
    title: "8 idées reçues sur Claude Code : Mythes et réalités",
    description:
      "Les 8 mythes les plus répandus sur Claude Code démystifiés : sécurité des MCP, coûts, terminologie, risques du mode auto et limites du contexte.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-04-20",
  },
  {
    path: "/content/bonnes-pratiques-securite",
    pathsByLocale: { en: "/content/security-best-practices" },
    title: "Sécurité Claude Code : 8 bonnes pratiques et checklist copiable",
    description:
      "Moindre privilège, audit MCP, profils sandboxés, scan des secrets : 8 bonnes pratiques avec checklist prête à l'emploi pour sécuriser Claude Code en équipe.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-05-09",
  },
  {
    path: "/content/claude-design-vs-figma",
    title: "Claude Design vs Figma : qui va gagner la guerre du design IA en 2026 ?",
    description:
      "Claude Design (Anthropic Labs, avril 2026) attaque frontalement Figma AI. Comparatif honnête : conversation vs toile, itération, brand system, handoff dev.",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-04-20",
  },
  {
    path: "/content/fuite-cle-api",
    pathsByLocale: { en: "/content/leaked-api-key-recovery" },
    title: "Clé API Anthropic fuitée ? Plan d'action en 5 étapes (2026)",
    description:
      "Votre clé API Anthropic sk-ant a fuité dans un commit, screenshot ou log ? Révoquez-la, faites la rotation, auditez les dégâts. Guide de récupération pas à pas.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-05-09",
  },
  {
    path: "/content/mode-plan-vs-thinking",
    pathsByLocale: { en: "/content/plan-vs-thinking-mode" },
    title: "Mode Plan vs Mode Thinking dans Claude Code : les différences clés",
    description:
      "Le mode Plan fait proposer un plan à Claude avant de toucher au code. Le mode Thinking lui fait raisonner plus longtemps. Deux leviers distincts, deux objectifs différents.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-04-20",
  },
  {
    path: "/content/ne-pas-donner-cles-api-a-claude-code",
    pathsByLocale: { en: "/content/do-not-give-api-keys-to-claude-code" },
    title: "Ne donnez jamais vos clés API ni vos vaults à Claude Code : ce qui peut vraiment mal tourner",
    description:
      "Partager une clé API ou un fichier vault avec Claude Code peut entraîner exfiltration, leak dans les logs ou commit public. Guide pratique pour cloisonner proprement.",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-04-21",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/ci-cd-cyber-securite",
    pathsByLocale: { en: "/content/ci-cd-cyber-security" },
    title: "CI/CD et cybersécurité en 2026 : pourquoi c'est devenu non-négociable avec les agents IA",
    description:
      "Avec l'explosion du code généré par IA, une CI/CD robuste n'est plus un bonus : c'est la ligne de défense. Guide pratique avec Red Team, Blue Team et Purple Team.",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-12-30",
  },
  {
    path: "/content/comprendre-claude-code-internals",
    title: "Comprendre les internals de Claude Code par ses leaks",
    description:
      "Ce que les system prompts fuités révèlent sur l'architecture interne de Claude Code, et ce qu'on peut en déduire pour écrire de meilleurs CLAUDE.md.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-06-03",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/garry-tan-stack-claude-code",
    title: "gstack de Garry Tan : verdict après un mois d'usage en équipe FR",
    description:
      "Review critique du stack Claude Code de Garry Tan (CEO YC). 35 commandes, philosophie solo founder, ce qui marche et ce qui coince en contexte français.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-05-12",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/karpathy-claude-md-analyse",
    title: "CLAUDE.md façon Karpathy : analyse et version FR",
    description:
      "Décryptage du CLAUDE.md inspiré d'Andrej Karpathy : 4 principes contre les dérives de Claude Code, ce qui se transpose en équipe, et un modèle FR prêt à coller.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-05-12",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/sonnet-5-fable-5-nouveaux-modeles",
    pathsByLocale: { en: "/content/claude-sonnet-5-fable-5-new-models" },
    title: "Claude Sonnet 5 et Fable 5 : ce qui change vraiment pour vous dans Claude Code",
    description:
      "Claude Sonnet 5, vrai complément à Opus 4.8 : prix, contexte, tokenizer, thinking adaptatif. Et pourquoi Fable 5, suspendu depuis le 12 juin 2026 sur ordre du gouvernement américain, reste indisponible.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-07-01",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/fable-5-est-de-retour",
    pathsByLocale: { en: "/content/fable-is-back-what-you-must-know" },
    title: "Fable 5 est de retour : ce qu'il faut savoir",
    description:
      "Fable 5 redéployé le 1er juillet 2026 après trois semaines de suspension : calendrier complet, nouvelles garanties de sécurité et conditions d'accès pour Claude Code.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-07-01",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/benchmarks-llm",
    title: "Benchmarks LLM : tableaux de référence par catégorie",
    description:
      "Terminal-Bench, SWE-bench, GPQA Diamond, Arena : les scores des principaux modèles LLM par catégorie, avec la source, le statut éditeur ou indépendant et la date de chaque relevé.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-07-28",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/opus-5-face-aux-nouveaux-gpt",
    pathsByLocale: { en: "/content/opus-5-vs-new-gpt-models" },
    title: "Opus 5, GPT-5.6, Kimi K3 : trois lancements, trois classements qui se contredisent",
    description:
      "Claude Opus 5 (24 juillet 2026), GPT-5.6 (9 juillet) et Kimi K3 (27 juillet) sont sortis à quelques semaines d'écart. Prix, benchmarks, et pourquoi le trône WebDev Arena a changé de main en trois jours.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-07-28",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/kimi-k3-ce-qui-change",
    pathsByLocale: { en: "/content/kimi-k3-what-changes" },
    title: "Kimi K3 : le premier modèle ouvert de classe 3T, et ce qui change vraiment",
    description:
      "Moonshot AI publie Kimi K3 fin juillet 2026 : 2,78 billions de paramètres, une licence à seuils commerciaux et une première place open-weight sur l'Intelligence Index. Le décryptage sans le bruit.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-07-28",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/kimi-k3-dans-le-tech-report",
    pathsByLocale: { en: "/content/kimi-k3-tech-report" },
    title:
      "Ce que le tech report de Kimi K3 apprend sur la construction d'un modèle frontière en 2026",
    description:
      "KDA, NoPE, Stable LatentMoE, Per-Head Muon : plongée dans les choix d'architecture de Kimi K3, le premier modèle open weight de classe 3T, expliqués sans jargon inutile.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-07-28",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/lire-un-benchmark-llm",
    pathsByLocale: { en: "/content/how-to-read-llm-benchmarks" },
    title: "Lire un benchmark LLM sans se faire avoir : le guide de survie",
    description:
      "SWE-bench, BrowseComp, WebDev Arena : chaque annonce de modèle apporte son lot de scores impressionnants. Neuf pièges réels, vérifiés en juillet 2026, pour apprendre à les décoder vous-même.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-07-28",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/open-weights-vs-modeles-fermes",
    pathsByLocale: { en: "/content/open-weights-vs-closed-models" },
    title: "Poids ouverts vs modèles fermés : où en est vraiment l'écart en juillet 2026",
    description:
      "Kimi K3 est premier des modèles à poids ouverts sur l'Intelligence Index, mais licence, matériel et exploitation racontent une autre histoire. Le vrai calcul pour choisir.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-07-28",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/cout-reel-par-tache",
    pathsByLocale: { en: "/content/real-cost-per-task" },
    title: "Coût réel par tâche : ce que le prix au token ne vous dit pas",
    description:
      "Tokenizer, budget de réflexion, cache, contexte long, batch : les leviers qui déterminent la facture réelle d'une tâche, bien au-delà du prix affiché par million de tokens.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-07-28",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/claude-opus-5-5-ce-qui-change",
    pathsByLocale: { en: "/content/claude-opus-5-5-what-changes" },
    title: "Claude Opus 5.5 : le niveau de Fable 5.1, pour 40 % moins cher qu'Opus 5",
    description:
      "Anthropic sort Claude Opus 5.5 le 22 septembre 2026 : prix en baisse, cache à 0,20 $, sortie plus rapide et nouveau modèle par défaut dans Claude Code. Ce qui change vraiment pour vous.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-09-27",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/fable-5-1-et-mythos-5-1",
    pathsByLocale: { en: "/content/fable-5-1-and-mythos-5-1" },
    title: "Fable 5.1 et Mythos 5.1 : un seul modèle, deux niveaux de garde-fous",
    description:
      "Sortis le 1er septembre 2026, Claude Fable 5.1 et Mythos 5.1 sont le même modèle avec des protections différentes. Prix du cache divisé par quatre, moins de faux positifs cyber : le point pour les devs.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-09-27",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/gpt-6-face-a-opus-5-5",
    pathsByLocale: { en: "/content/gpt-6-vs-opus-5-5" },
    title: "GPT-6 face à Opus 5.5 : ce que disent vraiment les prix et les chiffres",
    description:
      "OpenAI lance GPT-6 Astra le 3 septembre 2026 puis Sol et Luna le 22, le jour même d'Opus 5.5. Tarifs officiels, benchmarks disponibles et pièges de comparaison, sans parti pris.",
    priority: 0.8,
    changeFrequency: "monthly",
    lastModified: "2026-09-27",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/messagerie-inter-sessions-claude-code",
    pathsByLocale: { en: "/content/claude-code-cross-session-messaging" },
    title: "Messagerie inter-sessions : vos sessions Claude Code se parlent enfin",
    description:
      "Depuis août 2026, une session Claude Code peut envoyer un message à une autre avec ListAgents et SendMessage. Fonctionnement, sécurité, réglages et cas d'usage concrets.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-09-27",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/tester-ses-plugins-avec-plugin-eval",
    pathsByLocale: { en: "/content/test-plugins-with-plugin-eval" },
    title: "claude plugin eval : mesurer enfin ce que votre plugin apporte",
    description:
      "Depuis la v2.1.269 (septembre 2026), Claude Code sait tester un plugin sur une suite de cas et le comparer à une session sans plugin. Tutoriel pas à pas, coûts et pièges.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-09-27",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/auto-mode-par-defaut",
    pathsByLocale: { en: "/content/auto-mode-by-default" },
    title: "L'auto mode devient le mode par défaut de Claude Code : ce qu'il faut savoir",
    description:
      "Depuis le 14 août 2026, les nouvelles sessions Claude Code démarrent en auto mode sur Pro, Max et Team, puis sur toutes les offres à partir de la v2.1.283. Ce que le classifieur bloque, et comment garder la main.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-09-27",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/watermark-texte-claude",
    pathsByLocale: { en: "/content/claude-text-watermark" },
    title: "Le watermark invisible de Claude : comment il marche et ce qu'il change pour vous",
    description:
      "Pour se conformer à l'AI Act européen, Anthropic ajoute un filigrane invisible aux textes de ses nouveaux modèles. Fonctionnement, limites, impact sur le code et les traductions, sans fantasmes.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-09-27",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/rapport-menaces-septembre-2026",
    pathsByLocale: { en: "/content/threat-report-september-2026" },
    title: "Rapport de menaces d'Anthropic (septembre 2026) : vos clés API IA sont devenues une cible",
    description:
      "Le rapport publié le 10 septembre 2026 décrit des attaquants qui volent des clés API IA pour s'en servir contre d'autres cibles. Les cas marquants et les leçons concrètes pour les devs.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-09-27",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/nouveautes-claude-code-aout-septembre-2026",
    pathsByLocale: { en: "/content/claude-code-whats-new-august-september-2026" },
    title: "Nouveautés Claude Code d'août et septembre 2026 : le récap utile",
    description:
      "/design, /diff en panneau, /skill-doctor, diagnostic du cache dans /cost, fork mode, style Concise, fin d'Ultraplan : les changements de Claude Code des v2.1.220 à v2.1.269 qui méritent votre attention.",
    priority: 0.75,
    changeFrequency: "monthly",
    lastModified: "2026-09-27",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/fallback-automatique-garde-fous",
    pathsByLocale: { en: "/content/automatic-model-fallback-safeguards" },
    title: "Pourquoi Claude Code change parfois de modèle en pleine session",
    description:
      "Fable 5.1, Opus 5.5 et Opus 5 basculent vers un autre modèle quand une requête touche à la cybersécurité ou à la biologie. Comment fonctionne ce fallback, comment le diagnostiquer et le contrôler.",
    priority: 0.7,
    changeFrequency: "monthly",
    lastModified: "2026-09-27",
    localesAvailable: ES_INFRA_LOCALES,
  },
  {
    path: "/content/harness-engineering-agents-code",
    pathsByLocale: {
      en: "/content/harness-engineering-for-coding-agents",
    },
    title: "Harness engineering : concevoir l’environnement d’un agent de code",
    description:
      "Un guide concret pour rendre un agent de code fiable : contexte du dépôt, outils, environnement, permissions, vérification, état et reprise.",
    priority: 0.9,
    changeFrequency: "monthly",
    lastModified: "2026-12-30",
  },
  {
    path: "/content/evaluer-agent-code",
    pathsByLocale: { en: "/content/evaluating-coding-agents" },
    title: "Évaluer un agent de code : construire votre première suite d’evals",
    description:
      "Un tutoriel pour transformer les traces d’un agent de code en tests reproductibles : cas réalistes, graders, essais répétés, analyse des échecs et boucle de régression.",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-12-30",
  },
  {
    path: "/content/agents-longue-duree-handoffs",
    pathsByLocale: { en: "/content/long-running-agents-and-handoffs" },
    title: "Agents longue durée : garder le fil entre deux sessions",
    description:
      "Un tutoriel pour faire avancer un agent de code sur plusieurs sessions : tâches vérifiables, journal de reprise, checkpoints Git, reprise propre et revue humaine.",
    priority: 0.85,
    changeFrequency: "monthly",
    lastModified: "2026-12-30",
  },
  {
    path: "/about",
    title: "À propos du Claude Codex",
    description:
      "Qui sommes-nous, pourquoi ce guide existe, et comment contribuer au projet open-source The Claude Codex.",
    priority: 0.5,
    changeFrequency: "monthly",
    lastModified: "2026-03-14",
  },
];
