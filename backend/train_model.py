"""Train the exact Gradient Boosting workflow defined by the project notebook."""
from __future__ import annotations

import json
from pathlib import Path

import joblib
import pandas as pd
from imblearn.over_sampling import SMOTE
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder

from app.services.preprocessing import RAW_FEATURES, TARGET, prepare_raw_training_data

BASE_DIR = Path(__file__).resolve().parent
DATA_FILE = BASE_DIR / "data" / "pbc.csv"
MODEL_DIR = BASE_DIR / "models"
FRONTEND_DATA = BASE_DIR.parent / "Frontend" / "src" / "data"


def display_name(name: str) -> str:
    names = {"trt": "Treatment", "hepato": "Hepatomegaly", "bili": "Bilirubin", "chol": "Cholesterol", "alk.phos": "Alkaline Phosphatase", "ast": "AST", "trig": "Triglycerides", "platelet": "Platelets", "protime": "Prothrombin Time"}
    return names.get(name, name.replace("_", " ").title())


def main() -> None:
    if not DATA_FILE.exists():
        raise FileNotFoundError(f"Dataset not found: {DATA_FILE}. Place the supplied pbc.csv there before training.")
    raw = pd.read_csv(DATA_FILE)
    numeric_medians = raw.copy()
    numeric_medians.columns = numeric_medians.columns.str.strip().str.lower().str.replace(" ", "_", regex=False)
    if "id" in numeric_medians:
        numeric_medians.drop(columns=["id"], inplace=True)
    medians = numeric_medians.median(numeric_only=True).dropna().to_dict()
    dataset = prepare_raw_training_data(raw)
    X = dataset.drop(columns=[TARGET])
    y = dataset[TARGET].apply(lambda value: 0 if value in [1, 2] else 1)
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)
    categorical_columns = X_train.select_dtypes(include=["object", "category"]).columns.tolist()
    encoders: dict[str, LabelEncoder] = {}
    for column in categorical_columns:
        encoder = LabelEncoder()
        X_train.loc[:, column] = encoder.fit_transform(X_train[column].astype(str))
        X_test.loc[:, column] = encoder.transform(X_test[column].astype(str))
        encoders[column] = encoder
    # Numeric columns already contain their dataset-wide median values as specified in the notebook.
    X_train_sm, y_train_sm = SMOTE(random_state=42).fit_resample(X_train, y_train)
    model = GradientBoostingClassifier(n_estimators=300, learning_rate=0.05, max_depth=3, random_state=42)
    model.fit(X_train_sm, y_train_sm)
    accuracy = float(accuracy_score(y_test, model.predict(X_test)))
    categories = {column: sorted(dataset[column].dropna().astype(str).unique().tolist()) for column in categorical_columns}
    feature_info = []
    for column in RAW_FEATURES:
        source = dataset[column] if column != "age" else raw["age"]
        entry = {"name": column, "display_name": display_name(column), "type": "categorical" if column in categorical_columns else "number"}
        if column in categories:
            entry["options"] = categories[column]
        else:
            numeric = pd.to_numeric(source, errors="coerce").dropna()
            entry["min"] = float(numeric.min())
            entry["max"] = float(numeric.max())
        feature_info.append(entry)
    dataset_info = {"dataset_name": "pbc.csv", "features": RAW_FEATURES, "target": TARGET, "classes": {"1": "Early Stage", "2": "Early Stage", "3": "Advanced Stage", "4": "Advanced Stage"}, "feature_details": feature_info}
    metadata = {"model": "Gradient Boosting Classifier", "n_estimators": 300, "learning_rate": 0.05, "max_depth": 3, "random_state": 42, "target": TARGET, "classes": {"0": "Early Stage", "1": "Advanced Stage"}, "balancing": "SMOTE", "training": "80/20 Stratified Train-Test Split", "numeric_medians": {key: float(value) for key, value in medians.items()}, "dataset_info": dataset_info, "accuracy": accuracy}
    MODEL_DIR.mkdir(exist_ok=True)
    FRONTEND_DATA.mkdir(parents=True, exist_ok=True)
    joblib.dump(model, MODEL_DIR / "liver_cirrhosis_model.pkl")
    joblib.dump(encoders, MODEL_DIR / "label_encoders.pkl")
    joblib.dump(X.columns.tolist(), MODEL_DIR / "feature_columns.pkl")
    (MODEL_DIR / "metadata.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")
    raw.head(min(10, len(raw))).to_csv(FRONTEND_DATA / "sample_dataset.csv", index=False)
    (FRONTEND_DATA / "dataset_info.json").write_text(json.dumps(dataset_info, indent=2), encoding="utf-8")
    print(f"Training complete. Hold-out accuracy: {accuracy:.4f}")


if __name__ == "__main__":
    main()
