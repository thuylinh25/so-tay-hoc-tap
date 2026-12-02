# Trang 1 — Machine Learning là gì

## Machine Learning là gì, quan hệ giữa AI, ML, Deep Learning ra sao và khác lập trình truyền thống ở điểm nào?

Machine Learning (ML) là một nhánh của Artificial Intelligence (AI), giúp máy tính học từ dữ liệu và tự cải thiện mà không cần được lập trình một cách tường minh — nói đơn giản là học từ dữ liệu quá khứ để đưa ra quyết định hoặc dự đoán tốt hơn cho tương lai. Về quan hệ: AI là khái niệm rộng nhất, ML là tập con của AI cho phép máy học từ dữ liệu, còn Deep Learning là tập con của ML sử dụng Neural Network với nhiều lớp. Khác với lập trình truyền thống — nơi con người viết các quy tắc tường minh để máy tính tuân theo, phù hợp với bài toán đơn giản, rõ ràng (ví dụ: if age > 18 → đủ điều kiện) — với ML, con người cung cấp dữ liệu và máy tính tự học quy luật từ dữ liệu đó, nên phù hợp với các bài toán phức tạp trong thực tế.

# Trang 2 — Các loại Machine Learning

## Ba loại Machine Learning chính khác nhau như thế nào?

Machine Learning chia thành ba loại dựa trên loại dữ liệu và cách thức học. Supervised Learning học từ labeled training data (input + output) để dự đoán đầu ra cho input mới, gồm Regression và Classification; Unsupervised Learning học từ unlabeled data (chỉ có input) để tìm pattern hoặc cấu trúc ẩn, gồm Clustering, Dimensionality Reduction và Association; Reinforcement Learning học bằng cách tương tác với environment, nhận reward cho hành động tốt và penalty cho hành động xấu, với mục tiêu tối đa hoá tổng reward.

# Trang 3 — Machine Learning Workflow

## Workflow của một dự án Machine Learning gồm những bước nào?

Workflow đi từ vấn đề đến dự đoán và cải thiện qua 10 bước: Problem Definition (xác định vấn đề), Data Collection (thu thập dữ liệu liên quan), Data Preparation (làm sạch, xử lý missing values, biến đổi dữ liệu), Feature Engineering (tạo feature có ý nghĩa), Model Training, Model Evaluation (đánh giá bằng metrics), Hyperparameter Tuning, Deployment, Monitoring (theo dõi hiệu năng, phát hiện drift) và Retraining (train lại định kỳ với dữ liệu mới). Các bước có thể lặp lại để cải thiện kết quả, và dữ liệu tốt cộng feature tốt sẽ cho model tốt hơn.

# Trang 4 — Dataset, Features & Labels

## Dataset, Features và Label khác nhau thế nào? Lấy ví dụ dự đoán giá nhà.

Dataset là tập hợp các examples hoặc records — mỗi dòng là một example (một đối tượng), mỗi cột là một thông tin về đối tượng đó. Features (input variables) là các cột mô tả đặc điểm của dữ liệu mà model dùng để học pattern; Label (target variable) là thứ ta muốn model dự đoán, tức output. Trong ví dụ giá nhà: features là diện tích, số phòng ngủ và vị trí, còn label là giá nhà — model học từ features để dự đoán label.

# Trang 5 — Training, Validation & Test Data

## Vì sao phải chia dataset thành Training, Validation và Test? Tỷ lệ điển hình là bao nhiêu?

Training Data là phần lớn nhất dùng để train model, nơi model học các pattern. Validation Data là phần nhỏ hơn dùng để tune hyperparameters, cải thiện và chọn ra model tốt nhất, đồng thời giúp tránh overfitting. Test Data là dữ liệu hoàn toàn mới mà model chưa từng thấy, chỉ dùng một lần duy nhất ở cuối cùng để cho đánh giá khách quan về hiệu năng model. Tỷ lệ chia điển hình là 70% Training – 15% Validation – 15% Test (hoặc 80–10–10), và điều quan trọng là giữ test data hoàn toàn tách biệt, chưa từng được model thấy.

# Trang 6 — Data Preprocessing

## Data Preprocessing gồm những bước phổ biến nào?

Preprocessing giúp làm sạch và biến đổi raw data lộn xộn thành dữ liệu hữu ích cho training, gồm: Handling Missing Values (điền giá trị thiếu bằng Mean/Median hoặc xoá dòng/cột có quá nhiều giá trị thiếu); Removing Duplicates (xoá dòng trùng lặp để tránh bias); Encoding Categorical Data (chuyển categories thành số bằng Label Encoding hoặc One-Hot Encoding để model hiểu được); Feature Scaling (đưa mọi features về cùng thang đo bằng Standardization Z-score hoặc Normalization về 0–1); Outlier Detection & Treatment (phát hiện giá trị bất thường và xử lý bằng cách xoá, giới hạn capping hoặc biến đổi); và Feature Engineering (tạo feature mới từ dữ liệu có sẵn).

# Trang 7 — Regression

## Regression là gì? Linear Regression hoạt động ra sao và dùng metrics nào để đánh giá?

Regression là loại supervised learning trong đó model dự đoán các giá trị số liên tục (continuous), ví dụ dự đoán giá nhà, nhiệt độ, lương, doanh số — dùng khi câu trả lời là một con số, không phải category. Linear Regression tìm đường thẳng phù hợp nhất y = mx + c (y là giá trị dự đoán, x là input feature, m là slope, c là intercept) sao cho error là nhỏ nhất, với error đo bằng các metric như Mean Squared Error; khoảng cách dọc từ điểm dữ liệu đến đường thẳng chính là error (residual). Các metric đánh giá regression gồm MAE (trung bình giá trị tuyệt đối của sai số), MSE/RMSE (phạt nặng hơn với sai số lớn, RMSE là căn bậc hai của MSE) và R² Score (cho biết model giải thích được bao nhiêu variance trong dữ liệu, từ 0–1).

# Trang 8 — Classification

## Classification là gì và các metric Accuracy, Precision, Recall, F1 được tính thế nào?

Classification là loại supervised learning trong đó model dự đoán các discrete classes hoặc categories — output là một class label chứ không phải giá trị liên tục, dùng khi target variable là một category/class (ví dụ Spam/Not Spam, phát hiện spam, chẩn đoán bệnh, nhận diện hình ảnh). Dựa trên Confusion Matrix với TP (True Positive), FP (False Positive), FN (False Negative), TN (True Negative), các metric được tính: Accuracy = (TP + TN) / Total; Precision = TP / (TP + FP); Recall (Sensitivity) = TP / (TP + FN); F1 Score = 2 × Precision × Recall / (Precision + Recall). Các thuật toán phổ biến gồm Logistic Regression, KNN, SVM, Decision Tree, Random Forest, Naive Bayes và Gradient Boosting (XGBoost, LightGBM).

# Trang 9 — Clustering

## Clustering là gì và thuật toán K-Means hoạt động theo những bước nào?

Clustering là kỹ thuật unsupervised learning, nhóm các data points tương tự nhau lại dựa trên pattern mà không cần bất kỳ label định sẵn nào — dữ liệu trong cùng một cluster thì giống nhau hơn, ở các cluster khác nhau thì khác biệt hơn; ứng dụng gồm phân khúc khách hàng, hệ thống gợi ý, nhóm tài liệu và phát hiện bất thường. K-Means hoạt động theo các bước: chọn số lượng cluster (K), khởi tạo centroid, gán mỗi data point vào centroid gần nhất, cập nhật centroid dựa trên các điểm đã gán, rồi lặp lại hai bước gán–cập nhật cho đến khi hội tụ (centroid không đổi).

# Trang 11 — Overfitting và Underfitting

## Overfitting và Underfitting khác nhau thế nào, khắc phục ra sao?

Underfitting (High Bias) xảy ra khi model quá đơn giản để nắm bắt pattern, khiến cả training error và test error đều cao; khắc phục bằng cách dùng model phức tạp hơn, thêm feature, train thêm nhiều epoch hoặc giảm regularization. Overfitting (High Variance) xảy ra khi model quá phức tạp và khớp theo cả noise trong training data, khiến training error rất thấp nhưng test error cao; khắc phục bằng cách dùng model đơn giản hơn, thu thập thêm dữ liệu, thêm regularization (L1/L2) hoặc dùng Dropout / Early Stopping. Model tốt (Good Fit) là điểm cân bằng giữa Bias và Variance, nơi model học được pattern thực sự và generalize tốt trên dữ liệu mới.

# Trang 12 — Model Evaluation

## Cross-Validation là gì và hoạt động như thế nào?

Cross-Validation là kỹ thuật đánh giá model đáng tin cậy hơn bằng cách chia dữ liệu thành k folds (ví dụ k = 5), train trên k−1 folds và validate trên 1 fold còn lại, lặp lại k lần sao cho mỗi fold đều được dùng làm validate một lần, rồi lấy điểm trung bình. Nó nằm trong Model Evaluation — quá trình đo lường mức độ hoạt động của model trên dữ liệu chưa từng thấy, giúp chọn ra model tốt nhất và phát hiện overfitting hoặc underfitting; lưu ý không đánh giá dựa trên training data và chỉ dùng test data một lần ở cuối.

# Trang 15 — ML Model dưới dạng API

## Vì sao nên deploy ML model dưới dạng API và luồng xử lý một request dự đoán diễn ra thế nào?

Sau khi model được train và evaluate, ta deploy nó thành một API để các ứng dụng có thể gửi dữ liệu và nhận dự đoán theo thời gian thực (real-time), giúp model dễ truy cập, có thể mở rộng, tái sử dụng trên nhiều nền tảng và tách biệt ML logic khỏi application logic. Luồng xử lý: client gửi dữ liệu đầu vào (features), API nhận request tại endpoint /predict, validate dữ liệu đầu vào, đưa dữ liệu vào model đã load vào memory, model đưa ra dự đoán, và API trả về dự đoán dưới dạng JSON response — ví dụ request {"features": [5.1, 3.5, 1.4, 0.2]} nhận response {"prediction": "setosa", "probability": 0.98}.
