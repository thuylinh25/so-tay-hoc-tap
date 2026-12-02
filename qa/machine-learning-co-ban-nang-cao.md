# Trang 2 — Các loại Machine Learning

## Semi-Supervised Learning là gì và khi nào nên dùng?

Semi-Supervised Learning kết hợp một lượng nhỏ dữ liệu đã gán nhãn với lượng lớn dữ liệu chưa gán nhãn để model học. Nó được dùng khi dữ liệu gán nhãn đắt đỏ hoặc khó thu thập nhưng dữ liệu chưa gán nhãn lại dồi dào, giúp cải thiện việc học với ít nhãn — ví dụ trong phân loại ảnh, nhận diện giọng nói, chẩn đoán y khoa và phân loại văn bản. Bốn nhóm ML chính gồm Supervised (dự đoán), Unsupervised (khám phá), Semi-Supervised (tận dụng nhãn giới hạn) và Reinforcement (học qua thử–sai và reward).

# Trang 4 — Tiền xử lý dữ liệu

## Data Leakage là gì và làm sao để ngăn nó trong tiền xử lý?

Data Leakage là hiện tượng thông tin từ test data rò rỉ vào quá trình training, khiến đánh giá không còn khách quan. Cách ngăn là luôn split dữ liệu thành training, validation và test set trước khi thực hiện bất kỳ bước tiền xử lý nào, và chỉ fit các phép biến đổi (như scaler) trên training data rồi transform lên test data.

## Normalization và Standardization khác nhau như thế nào?

Normalization (Min-Max Scaling) đưa giá trị về khoảng [0, 1] theo công thức x' = (x − x_min) / (x_max − x_min), hữu ích khi dữ liệu không phân phối chuẩn. Standardization (Z-Score Scaling) biến đổi dữ liệu về mean = 0, std = 1 theo công thức x' = (x − μ) / σ, hữu ích khi dữ liệu phân phối chuẩn. Cả hai đều là kỹ thuật Feature Scaling nhằm đưa các feature về cùng range để model hoạt động tốt hơn.

# Trang 5 — Exploratory Data Analysis (EDA)

## EDA là gì và gồm những kỹ thuật trực quan hoá nào?

EDA (Exploratory Data Analysis) là quá trình khám phá và tìm hiểu dữ liệu để phát hiện pattern, kiểm tra chất lượng, kiểm định giả thuyết và trích xuất insight hữu ích trước khi xây dựng model. Các kỹ thuật visualization chính gồm Histogram (thể hiện phân phối tần suất của dữ liệu liên tục), Box Plot (median, quartile, độ phân tán và outlier), Scatter Plot (mối quan hệ giữa hai numerical feature), Heatmap (trực quan hoá correlation giữa nhiều feature) và Pie Chart (tỉ lệ giữa các category). Quy trình EDA gồm: hiểu dữ liệu, kiểm tra chất lượng (missing values, duplicates, outliers), phân tích univariate, phân tích bivariate, rồi rút ra insight và hành động.

# Trang 7 — Các thuật toán Regression

## Ridge Regression và Lasso Regression khác nhau ở cơ chế regularization nào?

Ridge Regression thêm L2 penalty vào hàm mất mát: J = MSE + λΣβi², giúp giảm overfitting bằng cách co hệ số lại, dùng khi có nhiều feature hoặc multicollinear. Lasso Regression thêm L1 penalty: J = MSE + λΣ|βi|, và có thể đưa hệ số về đúng 0, nhờ đó thực hiện được feature selection, phù hợp với dữ liệu nhiều chiều (high-dimensional). Ngoài ra Linear Regression còn dựa trên các giả định: quan hệ giữa X và y là tuyến tính (Linearity), các quan sát độc lập (Independence), phương sai của error không đổi (Homoscedasticity), error phân phối chuẩn (Normality) và không có đa cộng tuyến mạnh (No Multicollinearity).

# Trang 8 — Các thuật toán Classification

## So sánh nhanh các thuật toán Classification phổ biến: Logistic Regression, KNN, Random Forest, Naive Bayes và SVM.

Logistic Regression là model tuyến tính dùng cho binary classification, xuất xác suất qua hàm sigmoid — đơn giản, nhanh, dễ diễn giải nhưng dễ underfit dữ liệu phức tạp. KNN là thuật toán non-parametric, class của một điểm được quyết định bởi class đa số của K neighbor gần nhất — không cần training nhưng predict chậm và nhạy với K. Random Forest là ensemble của nhiều decision tree với majority voting, cho độ chính xác cao và ổn định nhưng khó diễn giải hơn. Naive Bayes là thuật toán xác suất dựa trên định lý Bayes P(A|B) = P(B|A)P(A)/P(B) với giả định độc lập, nhanh và hiệu quả cho text, spam, NLP. SVM tìm hyperplane tối ưu để maximize margin giữa các class, hiệu quả với dữ liệu chiều cao nhưng chậm với dữ liệu lớn.

# Trang 9 — Unsupervised Learning

## K-Means, Hierarchical Clustering và DBSCAN khác nhau như thế nào?

K-Means là thuật toán centroid-based, tạo cluster hình cầu (spherical), cần biết trước số cluster K và không xử lý được noise, phù hợp với dataset lớn có cluster tách biệt rõ; nó lặp việc gán mỗi điểm cho centroid gần nhất và cập nhật centroid bằng mean của các điểm cho đến khi hội tụ. Hierarchical Clustering là tree-based, xây dựng hệ thống phân cấp cluster (Agglomerative bottom-up hoặc Divisive top-down) trực quan hoá bằng dendrogram, không cần K nhưng khả năng mở rộng thấp, phù hợp dataset nhỏ. DBSCAN là density-based, tạo cluster hình dạng bất kỳ, không cần K và xử lý được noise bằng cách nhận diện các điểm ở vùng mật độ thấp là noise/outlier, với hai tham số eps (bán kính neighborhood) và min_samples (số điểm tối thiểu) — tốt nhất cho cluster có noise và phát hiện outlier.

# Trang 11 — Các chỉ số đánh giá mô hình

## ROC Curve và ROC-AUC cho biết điều gì? AUC bằng 1 và 0.5 nghĩa là gì?

ROC Curve thể hiện trade-off giữa TPR (True Positive Rate) và FPR (False Positive Rate) ở các ngưỡng khác nhau, còn AUC (Area Under Curve) đo khả năng phân tách của model. AUC = 1 nghĩa là model hoàn hảo, AUC = 0.5 nghĩa là model đoán ngẫu nhiên, và AUC càng cao càng tốt. Khi chọn metric cần căn cứ vào mục tiêu business và chi phí sai số: ví dụ Fraud Detection ưu tiên Recall và ROC-AUC, Disease Prediction ưu tiên Recall và F1, còn lỗi thường gặp là dùng Accuracy cho dữ liệu mất cân bằng.

# Trang 12 — Cross-Validation & Hyperparameter Tuning

## Parameter và Hyperparameter khác nhau như thế nào? Grid Search, Random Search và Stratified K-Fold là gì?

Parameter là giá trị được model học từ training data và thay đổi trong quá trình training, ví dụ weight (w) và bias (b) trong Linear Regression. Hyperparameter là giá trị do người dùng thiết lập trước khi training, điều khiển quá trình training, ví dụ learning_rate, n_estimators, max_depth, C, k, alpha. Về tuning: Grid Search thử tất cả tổ hợp hyperparameter có thể (tìm kiếm toàn diện, exhaustive), trong khi Random Search thử ngẫu nhiên các tổ hợp trong không gian tham số và hiệu quả hơn khi không gian lớn — vì vậy Random Search được ưu tiên hơn Grid Search với không gian tham số lớn. Khi đánh giá bằng Cross-Validation, K-Fold chia dữ liệu thành K phần, dùng K−1 phần để train và 1 phần để validate, lặp lại K lần rồi lấy trung bình score; Stratified K-Fold còn giữ nguyên tỉ lệ phân phối class trong mỗi fold (ví dụ dữ liệu mất cân bằng Class 1: 90% – Class 0: 10% thì mỗi fold cũng có tỉ lệ tương tự 90:10) nên là bắt buộc cho bài toán classification với class mất cân bằng.

# Trang 13 — Bias–Variance

## Bias và Variance là gì? Độ phức tạp của model ảnh hưởng thế nào đến chúng?

Bias là sai số do model đưa ra giả định quá đơn giản, còn Variance là sai số do model quá nhạy với biến động nhỏ của training data. Độ phức tạp (complexity) của model điều khiển bias–variance trade-off: complexity thấp dẫn tới bias cao, variance thấp (underfitting); complexity cao dẫn tới bias thấp, variance cao (overfitting). Mục tiêu là chọn complexity tối ưu để tối thiểu hoá tổng sai số và đạt tổng quát hoá tốt trên dữ liệu chưa từng thấy.

# Trang 14 — Ensemble Learning

## Bagging và Boosting khác nhau như thế nào? Cho ví dụ thuật toán của mỗi loại.

Bagging train các model song song trên các mẫu (bootstrap sample) khác nhau để giảm Variance — ví dụ Random Forest gồm nhiều Decision Tree train trên bootstrap sample kết hợp random feature, giúp giảm overfitting và tốt với tabular data. Boosting train các model tuần tự, mỗi model sau tập trung sửa lỗi của model trước để giảm Bias — ví dụ AdaBoost, Gradient Boosting, XGBoost, LightGBM và CatBoost, trong đó XGBoost là GBM tối ưu với regularization và xử lý song song, còn CatBoost xử lý categorical feature bằng ordered boosting. Ngoài ra còn có Stacking (kết hợp các model khác nhau bằng một meta-learner, giảm cả bias và variance) và Voting (kết hợp dự đoán bằng majority hoặc averaging đơn giản).

# Trang 15 — Giảm chiều dữ liệu & Model Interpretability

## PCA hoạt động như thế nào và SHAP dùng để làm gì?

PCA (Principal Component Analysis) biến đổi các feature tương quan gốc thành các principal component không tương quan, trong đó PC1 nắm giữ variance lớn nhất, PC2 tiếp theo; các bước gồm standardize dữ liệu, tính covariance matrix, tính eigenvalue & eigenvector, chọn top 'k' PC rồi transform dữ liệu — nhờ đó giảm chiều mà vẫn giữ thông tin, và luôn phải scale dữ liệu trước khi áp dụng PCA. SHAP (SHapley Additive exPlanations) là kỹ thuật giải thích model dựa trên game theory (Shapley values): nó giải thích từng dự đoán riêng lẻ, thể hiện mỗi feature đóng góp dương (+) hay âm (−) vào dự đoán, dùng được với mọi model (model-agnostic) và giải thích ở cả mức Global (tổng quan) lẫn Local (từng dự đoán), với tổng SHAP value bằng dự đoán trừ base value.
