# Trang 1 — Simple Reflex Agents (agent phản xạ đơn giản)

## Simple Reflex Agent hoạt động dựa trên nguyên tắc nào?

Agent phản xạ đơn giản chỉ hành động dựa trên nhận thức hiện tại về môi trường, áp dụng các condition-action rule được định nghĩa sẵn theo logic "if–then". Nó phản hồi trực tiếp với tình huống trước mắt, không dựa vào kinh nghiệm quá khứ hay dự đoán kết quả tương lai.

## Simple Reflex Agent có những hạn chế gì về bộ nhớ và mô hình?

Loại agent này không ghi nhớ trạng thái trước đó hay thông tin đã lưu trữ, và không duy trì bất kỳ mô hình nội bộ nào về môi trường. Vì vậy nó hoạt động tốt nhất trong môi trường có thể quan sát đầy đủ và dễ dự đoán, ví dụ hệ thống đèn giao thông chuyển tín hiệu theo chu kỳ thời gian cố định.

# Trang 2 — Model-Based Reflex Agents (agent phản xạ dựa trên mô hình)

## Model-Based Reflex Agent khác Simple Reflex Agent ở điểm nào?

Khác biệt cốt lõi là agent dựa trên mô hình duy trì một mô hình nội bộ về môi trường, gồm trạng thái (state) cùng hiểu biết về cách thế giới thay đổi và hành động của nó gây ra điều gì. Nhờ bộ nhớ nội bộ này, nó xử lý được các tình huống không có sẵn đầy đủ thông tin và suy luận ra các chi tiết còn thiếu từ những quan sát chưa đầy đủ.

## Vì sao robot hút bụi là ví dụ của Model-Based Reflex Agent?

Robot hút bụi tự lập bản đồ các phòng và ghi nhớ những khu vực đã dọn, tức là nó duy trì trạng thái nội bộ về môi trường thay vì chỉ phản ứng với cảm biến hiện tại. Nhờ ngữ cảnh đã lưu, nó ra quyết định tốt hơn, chẳng hạn tránh dọn lại vùng đã sạch.

# Trang 3 — Goal-Based Agents (agent dựa trên mục tiêu)

## Goal-Based Agent lựa chọn hành động như thế nào?

Agent dựa trên mục tiêu tập trung vào một mục tiêu cụ thể và đánh giá xem mỗi lựa chọn giúp đạt mục tiêu đó như thế nào, kể cả việc tự hỏi "sẽ ra sao nếu tôi làm action A". Nó dùng các kỹ thuật tìm kiếm (search) và lập kế hoạch (planning) để tìm ra chuỗi hành động phù hợp, thay vì chỉ phản ứng với tình huống hiện tại.

## Goal-Based Agent cân nhắc yếu tố tương lai ra sao khi ra quyết định?

Trước khi quyết định, agent này lên kế hoạch trước và cân nhắc các kết quả, hệ quả có thể xảy ra trong tương lai, đồng thời khám phá nhiều hướng đi khác nhau để đạt kết quả mong muốn. Ví dụ các agent định tuyến logistics tìm lộ trình giao hàng tối ưu dựa trên các yếu tố như khoảng cách và thời gian.

# Trang 4 — Utility-Based Agents (agent dựa trên hàm hữu ích)

## Utility function trong Utility-Based Agent dùng để làm gì?

Utility function là hàm đo lường "giá trị" tổng thể hay mức độ thỏa mãn của một kết quả. Agent dựa trên hàm hữu ích không chỉ dừng ở việc đạt mục tiêu, mà đánh giá mức độ có lợi của từng hành động bằng hàm này, nhờ đó chọn được phương án tốt nhất khi phải đánh đổi (trade-off) hoặc đối mặt với sự không chắc chắn.

## Utility-Based Agent ra quyết định trong môi trường không chắc chắn như thế nào?

Nó chọn hành động dựa trên mức độ hữu ích hoặc reward kỳ vọng, và tối ưu các lựa chọn trong phạm vi những ràng buộc cho trước. Ví dụ agent quản lý danh mục đầu tư đánh giá từng khoản đầu tư dựa trên các yếu tố như rủi ro, lợi nhuận và mức độ đa dạng hóa.

# Trang 5 — Learning Agents (agent học)

## Learning Agent cải thiện hành vi của nó bằng cách nào?

Learning Agent cải thiện hành vi theo thời gian nhờ feedback từ các hành động trước đó: thành phần Critic đánh giá theo Performance Standard và đưa feedback cho Learning element, thành phần này thay đổi Performance element để nó quyết định tốt hơn. Ngoài ra Problem Generator còn đề xuất các thử nghiệm và mục tiêu học, giúp agent tạo ra kiến thức mới thay vì chỉ dựa vào quy tắc cố định — ví dụ chatbot chăm sóc khách hàng cải thiện độ chính xác nhờ học từ các lần tương tác trước.

# Trang 6 — Multi-Agent Systems (hệ thống đa agent)

## Multi-Agent System là gì và các agent trong đó tương tác ra sao?

Multi-Agent System (MAS) bao gồm nhiều agent tự chủ tương tác với nhau trong một môi trường chung, nơi chúng có thể hợp tác (cooperative), cạnh tranh (competitive) hoặc kết hợp cả hai (mixed) tùy tình huống. Việc ra quyết định được phân tán cho các agent mà không cần bộ điều khiển trung tâm, và hệ thống vẫn vận hành ổn định kể cả khi một số agent bị lỗi hoặc ngừng hoạt động, như hệ thống kho hàng với nhiều robot phối hợp.

# Trang 7 — Hierarchical Agents (agent phân cấp)

## Hierarchical Agent tổ chức việc ra quyết định như thế nào?

Agent phân cấp tổ chức việc ra quyết định theo từng tầng: tầng cao tập trung vào lập kế hoạch và điều phối, còn tầng thấp trực tiếp thực thi các hành động. Cấu trúc này tách biệt chiến lược khỏi các chi tiết vận hành, chia nhỏ tác vụ thành các cấp kiểm soát và trách nhiệm rõ ràng, giúp quản lý các tác vụ phức tạp — ví dụ hệ thống giao hàng bằng drone, trong đó việc quản lý cả đội bay nằm ở tầng trên còn điều hướng từng chiếc drone nằm ở tầng dưới.
