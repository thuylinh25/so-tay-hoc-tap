# Trang 1 — What is Machine Learning

## What is Machine Learning, how are AI, ML, and Deep Learning related, and how does it differ from traditional programming?

Machine Learning (ML) is a branch of Artificial Intelligence (AI) that helps computers learn from data and improve themselves without being explicitly programmed — simply put, learning from past data to make better decisions or predictions for the future. In terms of the relationship: AI is the broadest concept, ML is a subset of AI that lets machines learn from data, and Deep Learning is a subset of ML that uses Neural Networks with many layers. Unlike traditional programming — where humans write explicit rules for the computer to follow, suitable for simple, clear-cut problems (for example: if age > 18 → eligible) — with ML, humans provide the data and the computer learns the patterns from that data itself, making it suitable for complex real-world problems.

# Trang 2 — Types of Machine Learning

## How do the three main types of Machine Learning differ?

Machine Learning is divided into three types based on the kind of data and the way it learns. Supervised Learning learns from labeled training data (input + output) to predict the output for new inputs, and includes Regression and Classification; Unsupervised Learning learns from unlabeled data (input only) to find hidden patterns or structures, and includes Clustering, Dimensionality Reduction, and Association; Reinforcement Learning learns by interacting with an environment, receiving a reward for good actions and a penalty for bad actions, with the goal of maximizing the total reward.

# Trang 3 — Machine Learning Workflow

## What steps does a Machine Learning project workflow consist of?

The workflow goes from problem to prediction and improvement through 10 steps: Problem Definition (defining the problem), Data Collection (collecting relevant data), Data Preparation (cleaning, handling missing values, transforming the data), Feature Engineering (creating meaningful features), Model Training, Model Evaluation (evaluating with metrics), Hyperparameter Tuning, Deployment, Monitoring (tracking performance, detecting drift), and Retraining (periodically retraining with new data). The steps can repeat to improve the results, and good data plus good features make for a better model.

# Trang 4 — Dataset, Features & Labels

## How do Dataset, Features, and Label differ? Give a house price prediction example.

A Dataset is a collection of examples or records — each row is an example (one object), and each column is a piece of information about that object. Features (input variables) are the columns describing the characteristics of the data that the model uses to learn patterns; the Label (target variable) is what we want the model to predict, i.e. the output. In the house price example: the features are area, number of bedrooms, and location, while the label is the house price — the model learns from the features to predict the label.

# Trang 5 — Training, Validation & Test Data

## Why must the dataset be split into Training, Validation, and Test? What is the typical ratio?

Training Data is the largest portion, used to train the model, where the model learns the patterns. Validation Data is a smaller portion used to tune hyperparameters, improve, and select the best model, while also helping to avoid overfitting. Test Data is completely new data the model has never seen, used only once at the very end to give an objective evaluation of model performance. The typical split ratio is 70% Training – 15% Validation – 15% Test (or 80–10–10), and the important thing is to keep the test data completely separate, never seen by the model.

# Trang 6 — Data Preprocessing

## What common steps does Data Preprocessing include?

Preprocessing cleans and transforms messy raw data into data that is useful for training, including: Handling Missing Values (filling missing values with the Mean/Median or dropping rows/columns with too many missing values); Removing Duplicates (removing duplicate rows to avoid bias); Encoding Categorical Data (converting categories into numbers with Label Encoding or One-Hot Encoding so the model can understand them); Feature Scaling (bringing all features to the same scale with Standardization Z-score or Normalization to 0–1); Outlier Detection & Treatment (detecting abnormal values and handling them by removing, capping, or transforming); and Feature Engineering (creating new features from existing data).

# Trang 7 — Regression

## What is Regression? How does Linear Regression work and which metrics are used to evaluate it?

Regression is a type of supervised learning in which the model predicts continuous numeric values, for example predicting house prices, temperature, salary, or sales — used when the answer is a number, not a category. Linear Regression finds the best-fitting straight line y = mx + c (y is the predicted value, x is the input feature, m is the slope, c is the intercept) such that the error is minimized, with the error measured by metrics such as Mean Squared Error; the vertical distance from a data point to the line is the error (residual). Regression evaluation metrics include MAE (the mean absolute value of the errors), MSE/RMSE (penalizing large errors more heavily, with RMSE being the square root of MSE), and R² Score (showing how much of the variance in the data the model explains, from 0–1).

# Trang 8 — Classification

## What is Classification and how are the Accuracy, Precision, Recall, and F1 metrics calculated?

Classification is a type of supervised learning in which the model predicts discrete classes or categories — the output is a class label rather than a continuous value, used when the target variable is a category/class (for example Spam/Not Spam, spam detection, disease diagnosis, image recognition). Based on the Confusion Matrix with TP (True Positive), FP (False Positive), FN (False Negative), and TN (True Negative), the metrics are calculated as: Accuracy = (TP + TN) / Total; Precision = TP / (TP + FP); Recall (Sensitivity) = TP / (TP + FN); F1 Score = 2 × Precision × Recall / (Precision + Recall). Popular algorithms include Logistic Regression, KNN, SVM, Decision Tree, Random Forest, Naive Bayes, and Gradient Boosting (XGBoost, LightGBM).

# Trang 9 — Clustering

## What is Clustering and what steps does the K-Means algorithm follow?

Clustering is an unsupervised learning technique that groups similar data points together based on patterns without any predefined labels — data within the same cluster is more alike, while data in different clusters is more different; applications include customer segmentation, recommender systems, document grouping, and anomaly detection. K-Means works through these steps: choose the number of clusters (K), initialize the centroids, assign each data point to the nearest centroid, update the centroids based on the assigned points, then repeat the assign–update steps until convergence (the centroids no longer change).

# Trang 11 — Overfitting and Underfitting

## How do Overfitting and Underfitting differ, and how are they fixed?

Underfitting (High Bias) occurs when the model is too simple to capture the patterns, causing both training error and test error to be high; it is fixed by using a more complex model, adding features, training for more epochs, or reducing regularization. Overfitting (High Variance) occurs when the model is too complex and fits even the noise in the training data, causing very low training error but high test error; it is fixed by using a simpler model, collecting more data, adding regularization (L1/L2), or using Dropout / Early Stopping. A good model (Good Fit) is the balance point between Bias and Variance, where the model learns the real patterns and generalizes well on new data.

# Trang 12 — Model Evaluation

## What is Cross-Validation and how does it work?

Cross-Validation is a technique for evaluating a model more reliably by splitting the data into k folds (for example k = 5), training on k−1 folds and validating on the remaining 1 fold, repeating k times so that each fold is used for validation once, then taking the average score. It belongs to Model Evaluation — the process of measuring how well the model performs on unseen data, helping to select the best model and detect overfitting or underfitting; note that you should not evaluate on the training data and should only use the test data once at the end.

# Trang 15 — ML Model as an API

## Why deploy an ML model as an API, and how does a prediction request flow work?

After a model is trained and evaluated, we deploy it as an API so that applications can send data and receive predictions in real time, making the model easy to access, scalable, reusable across many platforms, and separating the ML logic from the application logic. The flow: the client sends the input data (features), the API receives the request at the /predict endpoint, validates the input data, feeds the data into the model loaded in memory, the model produces a prediction, and the API returns the prediction as a JSON response — for example, the request {"features": [5.1, 3.5, 1.4, 0.2]} receives the response {"prediction": "setosa", "probability": 0.98}.
