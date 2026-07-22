import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>

        <div className="career-info">

          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>


          {/* Innodata */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Gen AI Associate Engineer</h4>
                <h5>Innodata</h5>
              </div>
              <h3>May 2026 - Present</h3>
            </div>

            <p>
              • Engineered multi-agent GenAI workflows using LangGraph and LangChain orchestration, automating document classification and extraction
                pipelines that replaced 3 FTEs of manual processing and cut turnaround time by 40%.
              • Fine-tuned Meta LLaMA 3 and GPT-4 on proprietary enterprise datasets using PEFT/LoRA techniques, achieving 18% improvement over zero-
                shot baselines on domain-specific NLP benchmarks across annotation and data labeling tasks.
              • Built production RAG pipelines with Pinecone, FAISS, and ChromaDB as vector stores, enabling context-aware document retrieval over 1M+
                enterprise records with 32% reduction in hallucination rate versus standalone LLM responses.
              • Deployed containerized inference APIs using FastAPI, Docker, and Kubernetes on AWS, sustaining 3,000+ concurrent requests at sub-150ms
                p95 latency with zero-downtime rolling deployments via GitHub Actions CI/CD.
            </p>
          </div>

          {/* PNC */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Machine Learning Engineer</h4>
                <h5>PNC</h5>
              </div>
              <h3>January 2025 - April 2026</h3>
            </div>

            <p>
              • Developed end-to-end ML pipelines using TensorFlow and Scikit-learn for financial fraud detection and credit risk assessment, achieving high
                accuracy through feature engineering, hyperparameter tuning, and cross-validation techniques.
              • Built production-ready deep learning models using TensorFlow and XGBoost with MLflow for experiment tracking, implementing A/B testing
                frameworks and monitoring systems that reduced prediction latency by 40%.
              • Engineered scalable MLOps infrastructure on GCP using Vertex AI and Docker containers, establishing CI/CD pipelines for automated model
                deployment, version control, and drift detection across production environments.
              • Performed comprehensive data analysis using Pandas, NumPy, and Matplotlib on 10M+ financial records and designed transformer-based
                models for algorithmic trading using Hugging Face, delivering ensemble XGBoost insights and $2M in savings.

            </p>
          </div>

          {/* Shopify */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Machine Learning Engineer</h4>
                <h5>Shopify</h5>
              </div>
              <h3>May 2024 - August 2024</h3>
            </div>

            <p>
              • Built a merchant churn prediction system using XGBoost and LightGBM on 6M+ behavioral records, surfacing at-risk cohorts 30 days early and
                reducing churn rate by 19%.
              • Developed a personalized recommendation engine using collaborative filtering and matrix factorization, driving a 14% uplift in average order value across pilot merchant cohorts.
              • Automated ETL pipelines with Apache Spark and AWS S3, consolidating disparate data sources into a unified feature store and cutting ingestion latency from 6 hours to 45 minutes.
              • Implemented A/B testing frameworks with statistical significance testing to evaluate model variants, reducing time-to-production for new ML experiments by 50%.

            </p>
          </div>

          {/* Clark University */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Graudate Teaching Assistant</h4>
                <h5>Clark University</h5>
              </div>
              <h3>January 2024 - April 2024 | September 2024 - December 2024</h3>
            </div>

            <p>
              • Delivered weekly lab sessions for 60+ graduate students covering network security, cryptography, threat modeling, and ethical hacking across
                two full academic semesters.
              • Developed hands-on penetration testing labs using Wireshark, Metasploit, and Nmap, giving students practical exposure to real-world attack
                and defense scenarios.
              • Guided students through PKI, SSL/TLS, zero-trust architecture, and OWASP Top 10 during office hours, contributing to a 12% improvement in
                course pass rate.
              • Graded CTF challenges and security audit reports with detailed written feedback, maintaining academic rigor while accelerating learning
                through actionable critiques.

            </p>
          </div>


          {/* Accenture | Client: Kaiser Permanente */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Application Development Analyst</h4>
                <h5>Accenture | Client: Kaiser Permanente</h5>
              </div>
              <h3>October 2021 - December 2022</h3>
            </div>

            <p>
              • Led deployment of a patient readmission prediction system using XGBoost and Random Forest on 4M+ EHR records, achieving 87% AUC-ROC
                and enabling care coordinator intervention 72 hours before high-risk discharges.
              • Architected a real-time clinical NLP pipeline using BERT and spaCy to extract diagnosis codes and comorbidity signals from physician notes,
                improving model feature quality by 31%.
              • Built HIPAA-compliant ML pipelines on AWS SageMaker with PHI detection and audit logging, ensuring zero compliance violations across
                workflows serving 2M+ insured members.
              • Engineered chronic disease risk stratification models (diabetes, hypertension, CHF) enabling clinical teams to prioritize 15K+ high-risk patients
                monthly and mentored four junior engineers.

            </p>
          </div>



          {/* Accenture | Client: Kaiser Permanente */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Application Development Assocaite</h4>
                <h5>Accenture | Client: Kaiser Permanente</h5>
              </div>
              <h3>August 2020 - September 2021</h3>
            </div>

            <p>
              • Developed medication non-adherence models using Logistic Regression, Gradient Boosting, and SMOTE on imbalanced claims datasets,
                improving recall on non-adherent patients by 26%.
              • Automated feature engineering with Pandas and Scikit-learn on structured lab results, vitals, and demographics, reducing data scientist prep
                time by 45% per model iteration.
              • Designed SQL data marts on PostgreSQL aggregating claims, pharmacy, and lab data from multiple source systems into clean, versioned
                weekly training datasets for downstream ML teams.
              • Built Power BI dashboards surfacing model output metrics and population health KPIs to clinical managers, increasing model adoption through
                self-service insights without engineering dependency.

            </p>
          </div>

          {/* Optional Early Career / Project */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Machine Learning Projects</h4>
                <h5>Independent Work</h5>
              </div>
              <h3>Projects</h3>
            </div>

            <p>
              • Heart Disease Predictor — ML classification model predicting cardiac disease risk using clinical features with SHAP explainability.
              • Hospital Readmission Predictor — Ensemble model on EHR data identifying 30-day readmission risk to support proactive care coordination.
              • Automatic License Plate Recognition (Deep Learning) — End-to-end ALPR/ANPR system with deep learning-based detection and OCR character recognition on video streams.
              • Diabetes Risk Predictor — Patient-level diabetes risk scoring model using supervised learning with a Flask REST API and SHAP insights.
              • Object Detection & Academic Integrity AI (ARA) — 3rd Place & Innovative Solution Award — RAG-powered academic dishonesty detection tool using OpenCV, LangChain, and OpenAI APIs; awarded among 20+ competing teams.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Career;
