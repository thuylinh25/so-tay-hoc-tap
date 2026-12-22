# Trang 2 — Types of Machine Learning

## What is Semi-Supervised Learning, and when should it be used?

Semi-Supervised Learning combines a small amount of labeled data with a large amount of unlabeled data for the model to learn from. It is used when labeled data is expensive or hard to collect but unlabeled data is abundant, helping improve learning with few labels — for example in image classification, speech recognition, medical diagnosis, and text classification. The four main groups of ML are Supervised (prediction), Unsupervised (discovery), Semi-Supervised (leveraging limited labels), and Reinforcement (learning through trial and error and rewards).

# Trang 4 — Data Preprocessing

## What is Data Leakage, and how do you prevent it in preprocessing?

Data Leakage is the phenomenon where information from the test data leaks into the training process, making the evaluation no longer objective. The way to prevent it is to always split the data into training, validation, and test sets before performing any preprocessing step, and to fit transformations (such as a scaler) only on the training data and then transform the test data.

## How do Normalization and Standardization differ?

Normalization (Min-Max Scaling) brings values into the range [0, 1] using the formula x' = (x − x_min) / (x_max − x_min), and is useful when the data is not normally distributed. Standardization (Z-Score Scaling) transforms the data to mean = 0 and std = 1 using the formula x' = (x − μ) / σ, and is useful when the data is normally distributed. Both are Feature Scaling techniques that bring features onto the same range so the model performs better.

# Trang 5 — Exploratory Data Analysis (EDA)

## What is EDA, and what visualization techniques does it include?

EDA (Exploratory Data Analysis) is the process of exploring and understanding data in order to discover patterns, check quality, test hypotheses, and extract useful insights before building a model. The main visualization techniques include the Histogram (showing the frequency distribution of continuous data), Box Plot (median, quartiles, spread, and outliers), Scatter Plot (the relationship between two numerical features), Heatmap (visualizing correlation among many features), and Pie Chart (proportions among categories). The EDA process consists of: understanding the data, checking quality (missing values, duplicates, outliers), univariate analysis, bivariate analysis, and then drawing insights and actions.

# Trang 7 — Regression Algorithms

## How do Ridge Regression and Lasso Regression differ in their regularization mechanism?

Ridge Regression adds an L2 penalty to the loss function: J = MSE + λΣβi², which helps reduce overfitting by shrinking the coefficients, and is used when there are many features or multicollinearity. Lasso Regression adds an L1 penalty: J = MSE + λΣ|βi|, and it can drive coefficients to exactly 0, thereby performing feature selection, making it suitable for high-dimensional data. In addition, Linear Regression rests on assumptions: the relationship between X and y is linear (Linearity), observations are independent (Independence), the error variance is constant (Homoscedasticity), errors are normally distributed (Normality), and there is no strong multicollinearity (No Multicollinearity).

# Trang 8 — Classification Algorithms

## Briefly compare the popular Classification algorithms: Logistic Regression, KNN, Random Forest, Naive Bayes, and SVM.

Logistic Regression is a linear model used for binary classification that outputs probabilities through the sigmoid function — simple, fast, and easy to interpret, but prone to underfitting complex data. KNN is a non-parametric algorithm where the class of a point is decided by the majority class of its K nearest neighbors — it needs no training, but prediction is slow and it is sensitive to K. Random Forest is an ensemble of many decision trees with majority voting, giving high accuracy and stability but being harder to interpret. Naive Bayes is a probabilistic algorithm based on Bayes' theorem P(A|B) = P(B|A)P(A)/P(B) with an independence assumption, fast and effective for text, spam, and NLP. SVM finds the optimal hyperplane that maximizes the margin between classes, effective with high-dimensional data but slow with large datasets.

# Trang 9 — Unsupervised Learning

## How do K-Means, Hierarchical Clustering, and DBSCAN differ?

K-Means is a centroid-based algorithm that creates spherical clusters, requires knowing the number of clusters K in advance, and cannot handle noise; it suits large datasets with clearly separated clusters, and it iterates assigning each point to the nearest centroid and updating the centroid as the mean of the points until convergence. Hierarchical Clustering is tree-based, building a hierarchy of clusters (Agglomerative bottom-up or Divisive top-down) visualized with a dendrogram; it does not need K but has low scalability, suiting small datasets. DBSCAN is density-based, creates clusters of arbitrary shape, does not need K, and handles noise by identifying points in low-density regions as noise/outliers, with two parameters eps (the neighborhood radius) and min_samples (the minimum number of points) — it is best for clusters with noise and for outlier detection.

# Trang 11 — Model Evaluation Metrics

## What do the ROC Curve and ROC-AUC tell us? What do AUC values of 1 and 0.5 mean?

The ROC Curve shows the trade-off between TPR (True Positive Rate) and FPR (False Positive Rate) at different thresholds, while AUC (Area Under Curve) measures the model's ability to separate the classes. AUC = 1 means a perfect model, AUC = 0.5 means the model is guessing randomly, and a higher AUC is better. When choosing a metric, you need to base it on the business goal and the cost of errors: for example, Fraud Detection prioritizes Recall and ROC-AUC, Disease Prediction prioritizes Recall and F1, and a common mistake is using Accuracy for imbalanced data.

# Trang 12 — Cross-Validation & Hyperparameter Tuning

## How do Parameters and Hyperparameters differ? What are Grid Search, Random Search, and Stratified K-Fold?

A Parameter is a value learned by the model from the training data that changes during training, for example the weight (w) and bias (b) in Linear Regression. A Hyperparameter is a value set by the user before training that controls the training process, for example learning_rate, n_estimators, max_depth, C, k, alpha. For tuning: Grid Search tries all possible hyperparameter combinations (an exhaustive search), while Random Search tries random combinations within the parameter space and is more efficient when the space is large — which is why Random Search is preferred over Grid Search for large parameter spaces. When evaluating with Cross-Validation, K-Fold splits the data into K parts, uses K−1 parts for training and 1 part for validation, repeats K times, and averages the scores; Stratified K-Fold additionally preserves the class distribution ratio in each fold (for example, with imbalanced data of Class 1: 90% – Class 0: 10%, each fold has a similar 90:10 ratio), so it is mandatory for classification problems with imbalanced classes.

# Trang 13 — Bias–Variance

## What are Bias and Variance? How does model complexity affect them?

Bias is the error from the model making overly simple assumptions, while Variance is the error from the model being too sensitive to small fluctuations in the training data. Model complexity controls the bias–variance trade-off: low complexity leads to high bias and low variance (underfitting); high complexity leads to low bias and high variance (overfitting). The goal is to choose the optimal complexity to minimize total error and achieve good generalization on unseen data.

# Trang 14 — Ensemble Learning

## How do Bagging and Boosting differ? Give example algorithms for each.

Bagging trains models in parallel on different bootstrap samples to reduce Variance — for example, Random Forest consists of many Decision Trees trained on bootstrap samples combined with random features, helping reduce overfitting and working well with tabular data. Boosting trains models sequentially, with each subsequent model focusing on correcting the previous model's errors to reduce Bias — for example AdaBoost, Gradient Boosting, XGBoost, LightGBM, and CatBoost, where XGBoost is an optimized GBM with regularization and parallel processing, and CatBoost handles categorical features with ordered boosting. There are also Stacking (combining different models with a meta-learner, reducing both bias and variance) and Voting (combining predictions by simple majority or averaging).

# Trang 15 — Dimensionality Reduction & Model Interpretability

## How does PCA work, and what is SHAP used for?

PCA (Principal Component Analysis) transforms the original correlated features into uncorrelated principal components, where PC1 captures the largest variance and PC2 the next; the steps are to standardize the data, compute the covariance matrix, compute eigenvalues and eigenvectors, select the top 'k' PCs, and then transform the data — thereby reducing dimensionality while retaining information, and you must always scale the data before applying PCA. SHAP (SHapley Additive exPlanations) is a model explanation technique based on game theory (Shapley values): it explains each individual prediction, shows whether each feature contributes positively (+) or negatively (−) to the prediction, works with any model (model-agnostic), and explains at both the Global level (overall) and the Local level (individual predictions), with the sum of SHAP values equal to the prediction minus the base value.
