export type Lang = "pt" | "en";

export const copy = {
  pt: {
    nav: {
      projects: "Projetos",
      skills: "Competências",
      about: "Sobre",
      experience: "Experiência",
      contact: "Contato",
    },
    download: "Baixar CV",
    role: "AI Engineer | Software & Data",
    intro:
      "Transformo dados, inteligência artificial e engenharia de software em produtos e soluções reais.",
    tags: ["AI Engineering", "Data Science", "Software Engineering"],
    seeProjects: "Ver projetos",
    talk: "Falar comigo",
    network: "Rede neural",
    play: "Animar rede neural",
    pause: "Pausar rede neural",
    projectsEyebrow: "01 / Portfólio",
    projectsTitle: "Projetos selecionados",
    labels: {
      problem: "Problema",
      architecture: "Arquitetura",
      stack: "Tecnologias",
      role: "Minha contribuição",
      results: "Resultados e limitações",
      link: "Repositório",
    },
    skillsEyebrow: "02 / Competências",
    skillsTitle: "O que eu construo",
    aboutEyebrow: "03 / Sobre",
    aboutTitle: "De Recife, PE",
    about:
      "Sou James William. Atualmente atuo como analista de sistemas em um órgão de ciência e tecnologia do estado de Pernambuco, onde desenvolvo assistentes de IA e trabalho com dados para apoiar decisões. Antes disso, cofundei uma startup de tecnologia e levei um aplicativo até as lojas e os primeiros usuários.",
    education: "Formação",
    degrees: [
      "Pós-graduação em Data Science · Descomplica · 2024–2025",
      "Análise e Desenvolvimento de Sistemas · Estácio de Sá · 2021–2023",
    ],
    careerEyebrow: "04 / Carreira",
    careerTitle: "Experiência",
    jobs: [
      {
        period: "2026 — Atual",
        org: "FACEPE — Fundação de Amparo à Ciência e Tecnologia do Estado de Pernambuco",
        role: "Analista de Sistemas e Dados",
        text: "Desenvolvimento de assistente com RAG, consultas SQL e indicadores para apoio à decisão. Mapeamento de processos e análise de diretrizes de governança de IA.",
      },
      {
        period: "2024 — Atual",
        org: "Tecnologia",
        role: "Cofundador e líder técnico de IA e Produto",
        text: "Liderança técnica do Tarefas Perto, feito em React Native, Firebase e Machine Learning. O projeto foi um dos 80 selecionados no Startup NE 2025. A startup também foi incubada e contemplada por edital de fomento.",
      },
    ],
    contactEyebrow: "05 / Contato",
    contactTitle: "Vamos conversar?",
    top: "Topo",
    lang: "EN",
  },
  en: {
    nav: {
      projects: "Projects",
      skills: "Skills",
      about: "About",
      experience: "Experience",
      contact: "Contact",
    },
    download: "Download CV",
    role: "AI Engineer | Software & Data",
    intro:
      "I turn data, artificial intelligence, and software engineering into real products and solutions.",
    tags: ["AI Engineering", "Data Science", "Software Engineering"],
    seeProjects: "See projects",
    talk: "Get in touch",
    network: "Neural network",
    play: "Play neural network",
    pause: "Pause neural network",
    projectsEyebrow: "01 / Portfolio",
    projectsTitle: "Selected projects",
    labels: {
      problem: "Problem",
      architecture: "Architecture",
      stack: "Technologies",
      role: "My contribution",
      results: "Results and limitations",
      link: "Repository",
    },
    skillsEyebrow: "02 / Skills",
    skillsTitle: "What I build",
    aboutEyebrow: "03 / About",
    aboutTitle: "From Recife, PE",
    about:
      "I am James William. I currently work as a systems analyst at a science and technology agency of the state of Pernambuco, where I build AI assistants and work with data to support decisions. Before that, I co-founded a technology startup and took an app to the stores and its first users.",
    education: "Education",
    degrees: [
      "Graduate degree in Data Science · Descomplica · 2024–2025",
      "Systems Analysis and Development · Estácio de Sá · 2021–2023",
    ],
    careerEyebrow: "04 / Career",
    careerTitle: "Experience",
    jobs: [
      {
        period: "2026 — Present",
        org: "FACEPE — Fundação de Amparo à Ciência e Tecnologia do Estado de Pernambuco",
        role: "Systems and Data Analyst",
        text: "Development of a RAG assistant, SQL queries, and indicators for decision support. Process mapping and analysis of AI governance guidelines.",
      },
      {
        period: "2024 — Present",
        org: "Technology",
        role: "Co-founder and technical lead for AI and Product",
        text: "Technical leadership of Tarefas Perto, built with React Native, Firebase, and Machine Learning. The project was one of 80 selected for Startup NE 2025. The startup was also incubated and awarded a funding grant.",
      },
    ],
    contactEyebrow: "05 / Contact",
    contactTitle: "Let’s talk",
    top: "Top",
    lang: "PT",
  },
} as const;

export const skills = {
  pt: [
    [
      "Software Engineering",
      "FastAPI, React, TypeScript, React Native, APIs REST, Firebase, Redis, Git, testes unitários e BDD.",
    ],
    [
      "Artificial Intelligence & Machine Learning",
      "RAG, LangGraph, embeddings MiniLM, ChromaDB, agentes de IA, Scikit-learn e sistemas de recomendação.",
    ],
    [
      "Data Engineering & Analytics",
      "Python, Pandas, SQL, SQL Server, ETL, Pentaho, dashboards e indicadores.",
    ],
    [
      "Computer Vision & Deep Learning",
      "TensorFlow, Keras, OpenCV, MediaPipe, YOLOv8 e reconhecimento de voz.",
    ],
  ],
  en: [
    [
      "Software Engineering",
      "FastAPI, React, TypeScript, React Native, REST APIs, Firebase, Redis, Git, unit tests, and BDD.",
    ],
    [
      "Artificial Intelligence & Machine Learning",
      "RAG, LangGraph, MiniLM embeddings, ChromaDB, AI agents, Scikit-learn, and recommendation systems.",
    ],
    [
      "Data Engineering & Analytics",
      "Python, Pandas, SQL, SQL Server, ETL, Pentaho, dashboards, and indicators.",
    ],
    [
      "Computer Vision & Deep Learning",
      "TensorFlow, Keras, OpenCV, MediaPipe, YOLOv8, and speech recognition.",
    ],
  ],
} as const;

export const projects = {
  pt: [
    {
      title: "Assistente com RAG",
      type: "IA generativa",
      stack: "LangGraph / MiniLM / FastAPI / React",
      problem:
        "Consultar normas e informações espalhadas em documentos exige busca manual e respostas difíceis de conferir.",
      architecture: [
        "Documentos e dados",
        "Embeddings · MiniLM",
        "Recuperação contextual",
        "LangGraph · LLM",
        "FastAPI · React",
      ],
      tech: "MiniLM gera os vetores porque é leve e adequado para busca semântica. LangGraph organiza o fluxo de recuperação e geração. FastAPI expõe a API e React com TypeScript monta a interface.",
      role: "Participei do desenvolvimento do assistente: recuperação de trechos, orquestração do fluxo e integração entre a API e a interface.",
      results:
        "O sistema responde com base em trechos recuperados dos documentos. O portfólio ainda não publica métricas de qualidade das respostas nem o volume da base.",
      href: "",
      link: "",
    },
    {
      title: "Tarefas Perto",
      type: "Produto digital",
      stack:
        "React Native / Firebase / Firestore / Pagar.me / Machine Learning",
      problem:
        "Clientes precisavam encontrar prestadores de serviços domésticos com confiança, e os prestadores precisavam de um fluxo claro de pedido e pagamento.",
      architecture: [
        "App React Native",
        "Firebase · Firestore",
        "Geolocalização e identidade",
        "Pagar.me · pagamento em garantia",
        "Recomendação · Machine Learning",
      ],
      tech: "React Native permitiu publicar o mesmo produto em Android e iOS. Firebase e Firestore cobriram autenticação e dados. Pagar.me entrou no pagamento em garantia. O modelo de Machine Learning ordena os prestadores.",
      role: "Liderei a concepção técnica, desenvolvi o aplicativo e o backend, e projetei o ranqueamento dos prestadores.",
      results:
        "O beta foi publicado na Google Play e na App Store, validado com usuários no Rec’n Play 2025, e o projeto ficou entre os 80 selecionados no Startup NE 2025.",
      href: "",
      link: "",
    },
    {
      title: "Visão de estoque",
      type: "Visão computacional",
      stack: "YOLOv8 / OpenCV / Python",
      problem:
        "Identificar espaços vazios em gôndolas de supermercado a partir de fotos, em ângulos e luz diferentes.",
      architecture: [
        "Imagens da gôndola",
        "Dataset público",
        "YOLOv8n",
        "Caixas delimitadoras",
        "Métricas de validação",
      ],
      tech: "YOLOv8n foi escolhido por ser leve o bastante para treinar com pouco recurso. OpenCV desenha as detecções. O dataset público separa produto, espaço vazio e demais regiões.",
      role: "Preparei o dataset, treinei o modelo, medi precisão, recall e mAP, e testei a marcação nas imagens.",
      results:
        "Após 10 épocas, a validação chegou a 62% de precisão, 42% de recall e mAP@0.5 de 49%. O modelo ainda gera falsos positivos e precisa de mais treino.",
      href: "",
      link: "",
    },
    {
      title: "Libras em tempo real",
      type: "Visão computacional",
      stack: "OpenCV / MediaPipe / Deep Learning",
      problem:
        "Traduzir sinais de Libras para texto a partir de vídeo, sem depender de digitação.",
      architecture: [
        "Vídeo em tempo real",
        "OpenCV · MediaPipe",
        "Dataset próprio",
        "Modelo de deep learning",
        "Texto",
      ],
      tech: "OpenCV captura e trata o vídeo. MediaPipe extrai pontos das mãos. O modelo de deep learning classifica o sinal.",
      role: "Criei o conjunto próprio de dados e desenvolvi o pipeline de vídeo até a conversão em texto.",
      results:
        "O modelo alcançou 88% de acurácia nos testes do projeto. O currículo não informa o tamanho da base nem o protocolo de validação, então esses números ainda não entram no estudo de caso.",
      href: "https://github.com/Jwilliam92/libras-system",
      link: "github.com/Jwilliam92/libras-system",
    },
    {
      title: "Voz em português",
      type: "Reconhecimento de fala",
      stack: "Áudio / Transcrição / PT-BR",
      problem:
        "Gerar legendas enquanto a pessoa fala, com um modelo ajustado ao português brasileiro.",
      architecture: [
        "Áudio ao vivo",
        "Modelo de voz em PT-BR",
        "Transcrição",
        "Legendas",
      ],
      tech: "O modelo personalizado foi integrado à geração automática de legendas para acompanhar a fala em tempo real.",
      role: "Integrei o modelo de reconhecimento de voz à geração de legendas.",
      results:
        "A transcrição acontece em tempo real. O currículo não publica taxa de erro nem o tamanho do conjunto de avaliação.",
      href: "",
      link: "",
    },
  ],
  en: [
    {
      title: "RAG assistant",
      type: "Generative AI",
      stack: "LangGraph / MiniLM / FastAPI / React",
      problem:
        "Looking up rules and information spread across documents takes manual search, and the answers are hard to check.",
      architecture: [
        "Documents and data",
        "Embeddings · MiniLM",
        "Contextual retrieval",
        "LangGraph · LLM",
        "FastAPI · React",
      ],
      tech: "MiniLM creates the vectors because it is light and suited to semantic search. LangGraph organizes retrieval and generation. FastAPI exposes the API, and React with TypeScript builds the interface.",
      role: "I took part in building the assistant: retrieving passages, orchestrating the flow, and connecting the API to the interface.",
      results:
        "The system answers from passages retrieved from the documents. This portfolio does not yet publish answer-quality metrics or the size of the document base.",
      href: "",
      link: "",
    },
    {
      title: "Tarefas Perto",
      type: "Digital product",
      stack:
        "React Native / Firebase / Firestore / Pagar.me / Machine Learning",
      problem:
        "Clients needed a reliable way to find home-service providers, and providers needed a clear flow for requests and payment.",
      architecture: [
        "React Native app",
        "Firebase · Firestore",
        "Location and identity",
        "Pagar.me · escrow payment",
        "Recommendation · Machine Learning",
      ],
      tech: "React Native made it possible to ship one product on Android and iOS. Firebase and Firestore covered authentication and data. Pagar.me handled escrow payment. The Machine Learning model ranks providers.",
      role: "I led the technical design, built the app and backend, and designed the provider ranking.",
      results:
        "The beta shipped on Google Play and the App Store, was tested with users at Rec’n Play 2025, and the project was among the 80 selected for Startup NE 2025.",
      href: "",
      link: "",
    },
    {
      title: "Stock vision",
      type: "Computer vision",
      stack: "YOLOv8 / OpenCV / Python",
      problem:
        "Find empty spaces on supermarket shelves from photos taken at different angles and lighting.",
      architecture: [
        "Shelf images",
        "Public dataset",
        "YOLOv8n",
        "Bounding boxes",
        "Validation metrics",
      ],
      tech: "YOLOv8n was chosen because it can be trained with limited computing power. OpenCV draws the detections. The public dataset separates product, empty space, and other regions.",
      role: "I prepared the dataset, trained the model, measured precision, recall, and mAP, and tested the markings on the images.",
      results:
        "After 10 epochs, validation reached 62% precision, 42% recall, and 49% mAP@0.5. The model still produces false positives and needs more training.",
      href: "",
      link: "",
    },
    {
      title: "Real-time Libras",
      type: "Computer vision",
      stack: "OpenCV / MediaPipe / Deep Learning",
      problem: "Translate Libras signs into text from video, without typing.",
      architecture: [
        "Live video",
        "OpenCV · MediaPipe",
        "Own dataset",
        "Deep learning model",
        "Text",
      ],
      tech: "OpenCV captures and processes the video. MediaPipe extracts hand landmarks. The deep learning model classifies the sign.",
      role: "I created the dataset and built the video pipeline through to text.",
      results:
        "The model reached 88% accuracy in the project tests. The CV does not state the dataset size or the validation protocol, so those figures are not included here.",
      href: "https://github.com/Jwilliam92/libras-system",
      link: "github.com/Jwilliam92/libras-system",
    },
    {
      title: "Portuguese speech",
      type: "Speech recognition",
      stack: "Audio / Transcription / PT-BR",
      problem:
        "Generate captions while someone speaks, using a model adapted to Brazilian Portuguese.",
      architecture: [
        "Live audio",
        "PT-BR speech model",
        "Transcription",
        "Captions",
      ],
      tech: "The custom model was connected to automatic caption generation so the transcript follows the speech in real time.",
      role: "I integrated the speech recognition model with caption generation.",
      results:
        "Transcription happens in real time. The CV does not publish an error rate or the size of the evaluation set.",
      href: "",
      link: "",
    },
  ],
} as const;
