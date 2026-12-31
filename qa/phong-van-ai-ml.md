# Trang 1 — LLM, Token, Embedding

## LLM là gì?

LLM là viết tắt của Large Language Model. Đây là một loại mô hình AI được huấn luyện trên lượng dữ liệu văn bản khổng lồ để hiểu và tạo ra văn bản giống con người. Các mô hình này học các pattern trong ngôn ngữ và có thể thực hiện các tác vụ như trả lời câu hỏi, tóm tắt, dịch thuật, viết code, v.v. Ví dụ quen thuộc là các dòng GPT của OpenAI, Claude của Anthropic và Gemini của Google.

## Embedding là gì?

Embedding là một biểu diễn số của văn bản (hoặc dữ liệu khác) trong một không gian vector liên tục. Nó giúp mô hình hiểu được ý nghĩa ngữ nghĩa (semantic meaning). Ví dụ: các từ "king" và "queen" sẽ có vector gần nhau. Luồng xử lý đi từ văn bản thô qua Tokenization (chuyển text thành tokens) rồi đến Embedding (chuyển tokens thành vectors).

# Trang 2 — Transformer và Self-Attention

## Transformer là gì?

Transformer là một kiến trúc mô hình deep learning được giới thiệu trong bài báo "Attention Is All You Need" của Vaswani et al., 2017. Nó hoàn toàn dựa trên attention mechanism, không sử dụng RNN hay CNN, và rất hiệu quả cho các tác vụ sequence-to-sequence như language modeling, translation, summarization, v.v. Các thành phần chính gồm Multi-Head Attention, Feed-Forward Network, Add & Norm (Residual + LayerNorm) và Positional Encoding.

## Vì sao Transformer gần như thay thế hoàn toàn RNN/LSTM cho LLM?

Transformer thay thế RNN/LSTM vì: chúng sử dụng self-attention, giúp nắm bắt các dependency tầm xa tốt hơn; chúng có thể parallelizable (xử lý song song), giúp huấn luyện nhanh hơn nhiều trên các tập dữ liệu lớn; chúng xử lý long sequences hiệu quả hơn; và chúng có khả năng scalability cùng hiệu năng tốt hơn ở quy mô lớn. Transformer đã giúp huấn luyện được các mô hình lớn hơn nhiều như BERT, GPT, T5, PaLM — những mô hình đang vận hành các LLM hiện đại.

## Self-attention là gì?

Self-attention là một cơ chế cho phép một token trong chuỗi chú ý (attend) đến tất cả các token khác trong chuỗi để tính toán biểu diễn của nó. Nó giúp mô hình hiểu được ngữ cảnh và mối quan hệ giữa tất cả các từ, bất kể khoảng cách giữa chúng.

## Query, Key, và Value trong attention là gì?

Trong attention, mỗi token được chuyển đổi thành ba vector: Query (Q) — token đang tìm kiếm điều gì; Key (K) — token chứa thông tin gì (dùng để so khớp); Value (V) — thông tin thực tế cần được tổng hợp. Cách hoạt động: Q của một token được so khớp với K của tất cả các token, similarity scores được tính (Q · K^T), scores qua softmax để có attention weights, và weights được dùng để lấy tổng có trọng số của V.

# Trang 3 — Multi-Head Attention, Positional Encoding, các biến thể Transformer

## Multi-head attention là gì?

Multi-head attention chạy nhiều self-attention operation song song với các phép chiếu (projection) đã học khác nhau. Điều này cho phép mô hình tập trung vào các phần khác nhau của input và nắm bắt các loại quan hệ khác nhau cùng lúc — mỗi head như đang nhìn chuỗi từ một góc nhìn khác nhau, kết hợp lại mang đến sự hiểu biết phong phú hơn. Luồng xử lý: Input → Head 1, Head 2, …, Head h → Concatenate → Linear → Output, và nó cải thiện khả năng của mô hình trong việc hiểu các pattern và dependency phức tạp.

## Positional encoding là gì?

Positional encoding là cách thêm thông tin về vị trí của các token trong chuỗi, vì Transformer không có khái niệm về thứ tự vốn có như RNN. Nó được cộng vào input embeddings. Hai phương pháp phổ biến là Sinusoidal positional encoding (cố định) và Learned positional encoding (có thể huấn luyện).

## Sự khác biệt giữa Transformer encoder-only, decoder-only, và encoder-decoder là gì?

Encoder-Only dùng cho các tác vụ hiểu (understanding) như classification, NER, search, embeddings — ví dụ BERT, theo luồng Input → Encoder → Output (Representation), tức BERT đọc toàn bộ câu. Decoder-Only dùng cho các tác vụ sinh văn bản (text generation), sinh từng token một — ví dụ GPT, theo luồng Input → Decoder → Output (Generated Text), tức GPT viết từng từ một. Encoder-Decoder dùng cho các tác vụ sequence-to-sequence như translation, summarization — ví dụ T5 làm cả hai, theo luồng Input → Encoder → Decoder → Output. Khác biệt chính nằm ở chỗ attention được áp dụng ở đâu và cách mô hình sử dụng ngữ cảnh để tạo ra output.

# Trang 4 — Context Window

## Context window là gì?

Context window là số lượng token tối đa mà một LLM có thể xem xét trong một lần (bao gồm cả input và token được sinh ra). Nó xác định lượng văn bản mà mô hình có thể "nhìn thấy" tại một thời điểm. Ví dụ: một mô hình với context window 8K có thể xử lý tối đa 8.192 token trong một request, và context window càng lớn càng cho phép mô hình xử lý tài liệu dài hơn và duy trì nhiều lịch sử hơn trong hội thoại.

## Điều gì xảy ra khi input vượt quá context window?

Nếu input dài hơn context window của mô hình: mô hình không xử lý được phần vượt quá, và kết quả tùy hệ thống. Nhiều API LLM từ chối request và trả về lỗi. Một số ứng dụng hoặc công cụ chạy model thì tự cắt bớt (truncate) input, thường là phần cũ nhất, mà không báo; khi đó thông tin quan trọng có thể bị mất, dẫn đến hiểu sai hoặc trả lời không chính xác. Giải pháp là sử dụng các kỹ thuật như chunking, summarization, hoặc Retrieval-Augmented Generation (RAG) để xử lý input dài.

# Trang 5 — Residual Connections và Softmax

## Residual connections là gì?

Residual connections (hay skip connections) cho phép input của một layer (hoặc một khối layer) được cộng vào output của nó, theo công thức Output = F(x) + x, trong đó F(x) là output của các layer và x là input. Chúng giúp huấn luyện các mô hình rất sâu bằng cách giảm vấn đề vanishing gradient và cải thiện luồng thông tin, khiến việc huấn luyện các mạng sâu hơn dễ dàng hơn và thường mang lại hiệu năng tốt hơn.

## Hàm softmax là gì?

Softmax chuyển đổi một vector số thực (logits) thành một phân phối xác suất, trong đó tất cả xác suất nằm trong khoảng 0 đến 1 và có tổng bằng 1, theo công thức softmax(zi) = e^zi / Σj e^zj. Softmax khuếch đại các giá trị lớn và làm giảm các giá trị nhỏ, biến điểm số (logits) thành xác suất. Trong LLM, softmax được dùng trên toàn bộ vocabulary để chuyển logits thành xác suất cho token tiếp theo.

# Trang 6 — Cách LLM sinh token và Pretraining

## LLM sinh ra token tiếp theo như thế nào?

LLM sinh văn bản từng token một theo cách autoregressive — chúng dự đoán token tiếp theo chỉ dựa trên các token trước đó. Các bước: (1) lấy input prompt và tokenize nó; (2) mô hình xử lý các token và tạo ra logits cho token tiếp theo; (3) áp dụng softmax để có xác suất trên toàn bộ vocabulary; (4) chọn token tiếp theo (ví dụ dùng greedy, top-k, hoặc top-p sampling); (5) nối (append) token đã chọn vào chuỗi; (6) lặp lại bước 2–5 cho đến khi đạt điều kiện dừng (ví dụ token `<eos>` hoặc đạt độ dài tối đa).

## Pretraining là gì?

Pretraining là giai đoạn ban đầu, nơi mô hình được huấn luyện trên một lượng lớn dữ liệu văn bản chưa gán nhãn để học các pattern và biểu diễn ngôn ngữ tổng quát. Mục tiêu thường là dự đoán token tiếp theo (causal language modeling) hoặc điền vào các token bị thiếu (masked language modeling): dòng GPT sử dụng causal language modeling, còn BERT sử dụng masked language modeling. Mục tiêu là học một sự hiểu biết rộng về ngôn ngữ, sự kiện, cú pháp (syntax), ngữ nghĩa (semantics) và kiến thức thế giới — chẳng hạn OpenAI GPT-3 được pretrain trên dữ liệu từ website, sách và Wikipedia, trong đó riêng Common Crawl được lọc từ khoảng 45 TB dữ liệu thô xuống còn khoảng 570 GB.

# Trang 7 — Dropout

## Dropout là gì?

Dropout là một kỹ thuật regularization, trong đó, trong quá trình huấn luyện, các neuron ngẫu nhiên bị "loại bỏ" (đặt về 0) với xác suất p. Điều này ngăn chặn sự co-adaptation giữa các neuron và giảm overfitting. Dropout chỉ được dùng trong quá trình huấn luyện — khi inference, tất cả neuron được sử dụng với trọng số đã được điều chỉnh (scaled) — và tỷ lệ dropout p thường trong khoảng 0.1 đến 0.5, nên đừng quên tắt dropout khi inference.

# Trang 8 — Transfer Learning

## Transfer learning là gì?

Transfer learning là một kỹ thuật, trong đó một mô hình đã học trên một tác vụ (source task) được tái sử dụng làm điểm khởi đầu cho một tác vụ khác (target task). Cách thực hiện: sử dụng một pre-trained model (ví dụ đã huấn luyện trên ImageNet), loại bỏ (các) layer cuối cùng của mô hình đó, thêm (các) layer mới cho tác vụ cụ thể của bạn, rồi fine-tune mô hình trên tập dữ liệu của riêng bạn. Lợi ích là tiết kiệm thời gian, cần ít dữ liệu hơn, hiệu năng tốt hơn và giảm compute; transfer learning được sử dụng rộng rãi trong NLP (ví dụ BERT), CV (ví dụ ResNet) và các mô hình speech, vì nó tận dụng kiến thức học được từ các tập dữ liệu lớn.
