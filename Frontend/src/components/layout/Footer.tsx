import { Link } from "@tanstack/react-router";
import { FiGithub, FiLinkedin, FiMail, FiActivity } from "react-icons/fi";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="gradient-brand flex size-10 items-center justify-center rounded-2xl text-primary-foreground">
              <FiActivity className="size-5" />
            </span>
            <span className="font-semibold">HepatoPredict AI</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            A Machine Learning Framework for Early and Advanced Stage Prediction of Liver Cirrhosis.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Research</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>IEEE Research Project</li>
            <li>Authors: Research Team, Department of Computer Science</li>
            <li>Model: Gradient Boosting + SMOTE</li>
            <li>Accuracy: 77.38%</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Explore</h3>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-muted-foreground">
            <li>
              <Link to="/about" className="transition-colors hover:text-foreground">
                About
              </Link>
            </li>
            <li>
              <Link to="/single-prediction" className="transition-colors hover:text-foreground">
                Single Prediction
              </Link>
            </li>
            <li>
              <Link to="/batch-prediction" className="transition-colors hover:text-foreground">
                Batch Prediction
              </Link>
            </li>
            <li>
              <Link to="/sample-dataset" className="transition-colors hover:text-foreground">
                Sample Dataset
              </Link>
            </li>
          </ul>
          <div className="mt-6 flex gap-3">
            {[
              { href: "https://github.com", icon: FiGithub, label: "GitHub" },
              { href: "https://linkedin.com", icon: FiLinkedin, label: "LinkedIn" },
              { href: "mailto:research@hepatopredict.ai", icon: FiMail, label: "Email" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-primary"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border px-4 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} HepatoPredict AI — IEEE Research Project. All rights reserved.
      </div>
    </footer>
  );
}
