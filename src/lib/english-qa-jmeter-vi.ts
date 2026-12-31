// Bản tiếng Việt của các câu hỏi–đáp JMeter (ghép theo id với JMETER_ITEMS trong english-qa-jmeter.ts).

export const JMETER_VI: Record<string, { q: string; a: string; short: string; followUps?: { question: string; answer: string }[] }> = {
  'qa-j01': {
    q: 'JMeter là gì, và nó không làm được gì?',
    short:
      'JMeter là công cụ Java mã nguồn mở, miễn phí của Apache để test tải và hiệu năng. Nó gửi yêu cầu ở mức giao thức như HTTP hay JDBC với nhiều người dùng ảo rồi đo phản hồi. Nó không phải trình duyệt: không chạy JavaScript, không vẽ trang, nên nó đo máy chủ chứ không đo những gì người dùng thấy trên màn hình.',
    a: 'JMeter là công cụ Java mã nguồn mở, miễn phí của Apache để test tải và hiệu năng. Nó làm việc ở mức giao thức: gửi yêu cầu HTTP, truy vấn database qua JDBC, tin nhắn JMS… với nhiều người dùng ảo cùng lúc, rồi ghi lại cách máy chủ phản hồi. Giới hạn quan trọng nhất là nó không phải trình duyệt. Nó không chạy JavaScript và không vẽ trang, nên con số cho biết thời gian của máy chủ và mạng, chứ không cho biết màn hình hiện nhanh hay chậm với người dùng. Muốn đo tốc độ phía giao diện, cần dùng thêm công cụ chạy trên trình duyệt như Lighthouse.',
    followUps: [
      {
        question: 'Dùng JMeter để test chức năng API được không?',
        answer: 'Được, có assertion là kiểm tra được mã trạng thái và nội dung phản hồi. Nhưng với test chức năng API hằng ngày, Postman hoặc framework viết bằng code dễ đọc, dễ debug và dễ review hơn, nên tôi sẽ để JMeter cho test tải.',
      },
    ],
  },
  'qa-j02': {
    q: 'Một test plan trong JMeter gồm những thành phần chính nào?',
    short:
      'Test Plan là gốc. Bên trong, Thread Group khai báo người dùng ảo, Sampler gửi yêu cầu, Config Element giữ cấu hình dùng chung, Timer thêm khoảng nghỉ, Pre-Processor và Post-Processor chuẩn bị dữ liệu và lấy giá trị ra, Assertion kiểm tra phản hồi, Listener thu kết quả.',
    a: 'Test Plan là gốc chứa mọi thứ. Thread Group khai báo người dùng ảo: bao nhiêu người, vào nhanh hay chậm, chạy bao lâu. Sampler, ví dụ HTTP Request, là phần gửi yêu cầu thật, còn Logic Controller quyết định thứ tự, vòng lặp và điều kiện. Config Element giữ cấu hình dùng chung, ví dụ HTTP Request Defaults, Header Manager, CSV Data Set Config. Timer thêm khoảng nghỉ, Pre-Processor chuẩn bị dữ liệu trước yêu cầu, Post-Processor lấy giá trị ra sau yêu cầu, Assertion kiểm tra phản hồi và Listener thu kết quả.',
    followUps: [
      {
        question: 'JMeter chạy các thành phần này theo thứ tự nào?',
        answer: 'Với mỗi sampler: Config Element, Pre-Processor, Timer, chính Sampler đó, Post-Processor, Assertion, rồi Listener. Vì vậy giá trị do Post-Processor lấy ra dùng được cho yêu cầu kế tiếp, không dùng được cho yêu cầu hiện tại.',
      },
      {
        question: 'Phạm vi (scope) hoạt động thế nào?',
        answer: 'Một thành phần áp dụng cho các sampler cùng cấp và cấp dưới của nó. Timer đặt ngay dưới Thread Group ảnh hưởng tới mọi yêu cầu trong đó, còn timer đặt dưới một sampler thì chỉ ảnh hưởng sampler ấy.',
      },
    ],
  },
  'qa-j03': {
    q: 'Threads, ramp-up period và loop count trong Thread Group nghĩa là gì?',
    short:
      'Thread là người dùng ảo. Ramp-up là thời gian JMeter dùng để khởi động hết số người đó, nên 100 thread trong 50 giây là mỗi giây thêm hai người. Loop count là số lần mỗi người lặp lại kịch bản. Khi test tải, nên đặt thời lượng chạy thay vì số vòng lặp cố định.',
    a: 'Số thread là số người dùng ảo, mỗi thread chạy kịch bản độc lập với nhau. Ramp-up là thời gian JMeter dùng để khởi động hết số thread: 100 thread với ramp-up 50 giây nghĩa là mỗi giây có thêm khoảng hai người. Loop count là số lần mỗi người lặp lại kịch bản, nên 100 thread với 10 vòng cho ra 1.000 lượt chạy. Với bài test tải, tôi sẽ cho lặp vô hạn và đặt thời lượng, ví dụ 30 phút, vì cần một đoạn tải ổn định đủ dài để đo. Nếu ramp-up quá ngắn, chính lúc khởi động đã thành một cú dồn tải không thực tế.',
    followUps: [
      {
        question: '100 thread có phải là 100 yêu cầu mỗi giây không?',
        answer: 'Không. Mỗi thread phải chờ phản hồi, cộng thêm think time nếu có, rồi mới gửi yêu cầu tiếp. Nếu một vòng mất hai giây thì 100 thread chỉ tạo khoảng 50 yêu cầu mỗi giây.',
      },
    ],
  },
  'qa-j04': {
    q: 'Làm sao tính được cần bao nhiêu thread để đạt mức throughput mục tiêu?',
    short:
      "Cách tôi học được là định luật Little: số người dùng đồng thời bằng throughput nhân với thời gian một vòng, tức thời gian phản hồi cộng think time. Muốn 50 giao dịch mỗi giây, phản hồi một giây, nghỉ ba giây thì cần khoảng 200 thread. Sau đó tôi sẽ chạy thử ngắn để kiểm tra throughput thật.",
    a: 'Cách tôi học được là định luật Little: số người dùng đồng thời bằng throughput nhân với thời gian một người đi hết một vòng, tức thời gian phản hồi cộng think time. Ví dụ mục tiêu 50 giao dịch mỗi giây, phản hồi một giây và nghỉ ba giây thì cần khoảng 50 nhân 4, tức 200 thread. Đó chỉ là điểm xuất phát, vì thời gian phản hồi thay đổi khi có tải. Tôi sẽ chạy thử một lượt ngắn, so throughput đạt được với mục tiêu rồi chỉnh lại. Nếu cần giữ một tốc độ cố định, tôi sẽ thêm Constant Throughput Timer hoặc Precise Throughput Timer và đảm bảo có đủ thread để đạt tốc độ đó.',
    followUps: [
      {
        question: 'Throughput timer có làm tăng tải được không?',
        answer: 'Không, nó chỉ hãm các thread lại cho khớp tốc độ mục tiêu. Nếu quá ít thread hoặc máy chủ chậm thì đơn giản là không đạt được mục tiêu.',
      },
    ],
  },
  'qa-j05': {
    q: 'Bạn xử lý correlation trong JMeter thế nào?',
    short:
      'Correlation là lấy một giá trị động, ví dụ token, từ phản hồi này để dùng cho yêu cầu sau. Cách làm là thêm JSON Extractor hoặc Regular Expression Extractor dưới yêu cầu trả về giá trị đó, lưu vào biến rồi dùng lại bằng ${token}. Tôi cũng sẽ đặt giá trị mặc định như NOT_FOUND để dễ thấy khi lấy hụt.',
    a: 'Correlation là lấy một giá trị động từ phản hồi này để dùng cho yêu cầu sau, ví dụ token đăng nhập, CSRF token hay mã đơn hàng. Cách làm là thêm một Post-Processor dưới yêu cầu trả về giá trị đó: JSON Extractor cho JSON, CSS Selector Extractor cho HTML, Regular Expression Extractor hoặc Boundary Extractor cho các dạng còn lại. Giá trị được lưu vào biến và các yêu cầu sau dùng lại bằng ${token}. Tôi sẽ luôn đặt giá trị mặc định như NOT_FOUND để thấy ngay khi lấy hụt. Để biết chỗ nào cần correlation, tôi sẽ ghi cùng một luồng hai lần rồi so sánh: giá trị nào khác nhau thì nhiều khả năng cần xử lý.',
    followUps: [
      {
        question: 'Hôm qua script chạy tốt, hôm nay trả về 401. Bạn kiểm tra gì trước?',
        answer: 'Thường là do token ghi cứng đã hết hạn. Tôi sẽ mở yêu cầu trong View Results Tree xem biến đã được thay bằng giá trị thật chưa, rồi kiểm tra extractor còn khớp với phản hồi đăng nhập không.',
      },
    ],
  },
  'qa-j06': {
    q: 'Làm sao để mỗi người dùng ảo dùng dữ liệu test khác nhau?',
    short:
      'Dùng CSV Data Set Config. Mỗi lần một người dùng bắt đầu vòng lặp, nó đọc một dòng trong file và đưa các cột vào biến như ${username}. Tôi sẽ chuẩn bị đủ số dòng, và quyết định khi hết file thì đọc lại từ đầu hay dừng thread.',
    a: 'JMeter có CSV Data Set Config cho việc này. Với mỗi thread, mỗi vòng lặp nó đọc một dòng và đưa các cột vào biến như ${username} và ${password}. Mặc định mọi thread dùng chung file, nên mỗi thread lấy dòng kế tiếp. Có hai thiết lập cần để ý: "Recycle on EOF" quyết định có đọc lại từ đầu khi hết file không, còn "Stop thread on EOF" thì cho người dùng đó dừng. Với dữ liệu chỉ dùng được một lần như mã voucher, tôi sẽ tắt đọc lại và chuẩn bị đủ dòng cho cả lượt chạy. Nếu dữ liệu không đa dạng, mọi người dùng cùng đánh vào một bản ghi đã được cache và kết quả trông đẹp hơn thực tế.',
    followUps: [
      {
        question: 'Còn những giá trị chỉ cần không trùng, không cần có thật thì sao?',
        answer: 'JMeter sinh được bằng hàm như __UUID, __RandomString, __time, hoặc bộ đếm ghép với số thứ tự thread, khỏi cần file.',
      },
    ],
  },
  'qa-j07': {
    q: 'JMeter có những loại timer nào, và dùng để làm gì?',
    short:
      'Timer thêm think time, vì người dùng thật có nghỉ giữa các thao tác. Constant Timer nghỉ một khoảng cố định, Uniform Random và Gaussian Random Timer nghỉ khoảng ngẫu nhiên, các throughput timer giữ một tốc độ mục tiêu. Không có timer thì vài thread cũng gửi nhiều yêu cầu hơn hẳn cùng số người thật.',
    a: 'Timer thêm khoảng nghỉ trước một yêu cầu, để mô phỏng lúc người dùng thật đọc hoặc gõ. Constant Timer nghỉ một khoảng cố định. Uniform Random Timer và Gaussian Random Timer nghỉ khoảng thay đổi, tự nhiên hơn và tránh việc mọi người dùng thao tác cùng nhịp. Constant Throughput Timer và Precise Throughput Timer hãm các thread để giữ một tốc độ mục tiêu. Synchronizing Timer thì ngược lại: giữ người dùng rồi thả ra cùng lúc, hợp để test flash sale hay tranh nhau món hàng cuối cùng. Một cái bẫy là phạm vi: timer đặt dưới Thread Group áp dụng cho mọi sampler, nên nhiều timer sẽ cộng dồn.',
  },
  'qa-j08': {
    q: 'Vì sao test tải vẫn cần assertion?',
    short:
      'Mặc định JMeter chỉ coi mã lỗi HTTP là thất bại. Máy chủ quá tải có thể trả 200 kèm thông báo lỗi hoặc danh sách rỗng, và JMeter vẫn tính là thành công. Vì vậy tôi sẽ thêm Response Assertion hoặc JSON Assertion gọn nhẹ ở các yêu cầu chính để chắc giao dịch chạy đúng thật.',
    a: 'Mặc định JMeter đánh dấu một yêu cầu HTTP là lỗi khi mã trạng thái thuộc nhóm 400, 500 hoặc khi kết nối hỏng. Nhưng máy chủ quá tải có thể trả 200 kèm thông báo lỗi, danh sách rỗng hoặc trang đăng nhập, và JMeter sẽ tính đó là một lượt thành công rất nhanh. Vì vậy tôi sẽ thêm Response Assertion hoặc JSON Assertion ở các yêu cầu chính, ví dụ kiểm tra trường status là SUCCESS. Duration Assertion còn đánh lỗi được những yêu cầu chậm hơn một ngưỡng. Nên giữ assertion ít và đơn giản, vì loại nặng như XPath phức tạp trên phản hồi lớn sẽ ngốn CPU của máy tạo tải và làm sai kết quả.',
  },
  'qa-j09': {
    q: 'Vì sao nên chạy test tải ở chế độ không giao diện (non-GUI), và lệnh là gì?',
    short:
      'Giao diện tốn nhiều bộ nhớ và CPU nên tự nó thành điểm nghẽn và làm sai kết quả. Chỉ nên dùng giao diện để dựng và debug script. Lượt chạy thật dùng dòng lệnh: jmeter -n -t test.jmx -l results.jtl -e -o report, lệnh này tạo luôn báo cáo HTML.',
    a: 'Giao diện chỉ để dựng và debug. Vẽ kết quả trực tiếp tốn bộ nhớ và CPU của máy tạo tải, nên chính công cụ thành điểm nghẽn và số đo bị sai. Lượt chạy thật nên dùng dòng lệnh: jmeter -n -t test.jmx -l results.jtl -e -o report. Trong đó -n là không giao diện, -t là file test plan, -l là file kết quả, còn -e đi với -o để xuất báo cáo HTML vào một thư mục, thư mục này phải trống hoặc chưa tồn tại. Trước khi chạy tôi cũng sẽ tắt các listener như View Results Tree, vì chúng giữ mọi phản hồi trong bộ nhớ.',
    followUps: [
      {
        question: 'Làm sao đổi số người dùng mà không phải sửa script?',
        answer: 'Dùng property trong Thread Group, ví dụ ${__P(users,10)}, rồi truyền giá trị ở dòng lệnh bằng -Jusers=200. Số 10 là mặc định khi không truyền gì.',
      },
    ],
  },
  'qa-j10': {
    q: 'Response time, latency và connect time trong JMeter khác nhau thế nào?',
    short:
      'Connect time là thời gian mở kết nối. Latency là thời gian từ lúc gửi yêu cầu tới khi phần đầu tiên của phản hồi về tới. Response time, JMeter gọi là elapsed, tính tới byte cuối cùng. Latency cao gợi ý máy chủ xử lý chậm hoặc mạng chậm; latency và elapsed chênh nhiều gợi ý phản hồi quá lớn.',
    a: 'Connect time là thời gian thiết lập kết nối, gồm cả bước bắt tay TLS. Latency là thời gian từ ngay trước khi gửi yêu cầu tới khi phần đầu tiên của phản hồi về tới, đã bao gồm connect time. Elapsed, tức response time trong báo cáo, tính tới khi nhận xong byte cuối cùng. Đọc ba số cùng nhau giúp chẩn đoán: connect time cao gợi ý vấn đề mạng hoặc máy chủ không nhận thêm kết nối được, latency cao gợi ý máy chủ xử lý chậm, còn latency và elapsed chênh nhau nhiều gợi ý phản hồi lớn hoặc băng thông hạn chế.',
  },
  'qa-j11': {
    q: 'Bạn đọc báo cáo JMeter thế nào?',
    short:
      'Tôi sẽ xem tỉ lệ lỗi trước, vì lỗi trả về nhanh làm thời gian phản hồi trông đẹp. Sau đó xem throughput có đạt mục tiêu không, rồi đọc p90, p95, p99 so với ngưỡng đã thống nhất thay vì số trung bình. Cuối cùng tôi sẽ xem biểu đồ theo thời gian và loại đoạn ramp-up ra khỏi kết luận.',
    a: 'Tôi sẽ đọc theo một thứ tự cố định. Đầu tiên là tỉ lệ lỗi và loại lỗi, vì lỗi trả về nhanh làm thời gian phản hồi trông đẹp. Thứ hai là throughput: có thật sự đạt mức tải đã định không? Nếu không thì các con số thời gian đang trả lời một câu hỏi khác. Thứ ba là các phân vị p90, p95, p99 so với ngưỡng đã thống nhất, xem theo từng giao dịch chứ không chỉ dòng tổng, vì số trung bình che mất các yêu cầu chậm. Sau đó là biểu đồ theo thời gian: bỏ đoạn ramp-up và ramp-down, và xem thời gian phản hồi có tăng dần khi tải không đổi không. Tôi sẽ đặt chỉ số máy chủ cùng khoảng thời gian bên cạnh rồi mới kết luận.',
    followUps: [
      {
        question: 'Trung bình 800 mili giây nhưng p99 là 9 giây thì nghĩa là gì?',
        answer: 'Phần lớn yêu cầu nhanh, nhưng cứ một trăm yêu cầu thì có một yêu cầu mất từ chín giây trở lên. Tôi sẽ xem phần đuôi đó gồm những gì: một endpoint cụ thể, các tài khoản nhiều dữ liệu, hay những lúc máy chủ khựng lại vì garbage collection hoặc chờ khóa.',
      },
    ],
  },
  'qa-j12': {
    q: 'Khi nào cần chạy JMeter phân tán, và chạy thế nào?',
    short:
      'Khi một máy không tạo đủ tải thì dùng nhiều máy. Một máy điều khiển gửi script tới các máy worker đang chạy jmeter-server rồi gom kết quả. Mỗi worker chạy đủ số thread đã khai báo, nên 100 thread trên ba worker là 300 người dùng. Mọi máy cần cùng phiên bản JMeter và Java.',
    a: 'Tôi đang học JMeter, theo tôi hiểu thì cần cách này khi một máy không tạo nổi mức tải cần thiết, nhận ra qua CPU, bộ nhớ hoặc mạng của máy đó chạm ngưỡng. Một máy điều khiển gửi test plan tới các máy worker đang chạy jmeter-server, khởi động chúng bằng tùy chọn -r hoặc -R, rồi gom kết quả. Lỗi hay gặp là số thread: mỗi worker chạy đủ số đã khai báo, nên 100 thread trên ba worker là 300 người dùng. Những điểm khác cần kiểm tra: các máy cùng phiên bản JMeter và Java, cổng giữa các máy đã mở, và file CSV được chép sang từng worker, tốt nhất là chia nhỏ để không trùng người dùng. Trước khi thêm máy, tôi sẽ tối ưu script đã, vì script gọn thường chạy vừa trên một máy.',
  },
  'qa-j13': {
    q: 'Variable và property trong JMeter khác nhau thế nào?',
    short:
      'Variable thuộc về một thread, nên mỗi người dùng ảo có giá trị riêng, ví dụ token của mình. Property là toàn cục, mọi thread và Thread Group dùng chung. Property dùng cho cấu hình truyền từ dòng lệnh, và để chuyển giá trị từ Thread Group này sang Thread Group khác.',
    a: 'Variable nằm trong một thread: mỗi người dùng ảo có một bản riêng, đúng thứ cần cho token đăng nhập hay username. Biến được đọc bằng ${token}. Property là toàn cục, dùng chung cho mọi thread và mọi Thread Group, đọc bằng ${__P(name)} hoặc ${__property(name)}. Property dùng cho cấu hình truyền từ dòng lệnh bằng -J, như host hay số người dùng. Đây cũng là cách chuyển dữ liệu giữa các Thread Group: ví dụ setUp Thread Group đăng nhập một lần rồi lưu token thành property, Thread Group chính đọc lại token đó.',
  },
  'qa-j14': {
    q: 'JMeter hết bộ nhớ, hoặc chính máy tạo tải thành điểm nghẽn. Bạn làm gì?',
    short:
      'Trước hết tôi sẽ xác nhận bằng cách theo dõi CPU, bộ nhớ và mạng trên máy chạy JMeter. Sau đó chạy non-GUI, tắt listener nặng, chỉ lưu trường cần thiết, giảm regex và script, dùng Groovy thay BeanShell. Tiếp theo mới tăng heap của Java, và cuối cùng là chia tải ra nhiều máy.',
    a: 'Tôi đang học JMeter, và đây là thứ tự tôi sẽ làm. Trước hết tôi sẽ xác nhận vấn đề nằm ở phía mình: trong lúc chạy, theo dõi CPU, bộ nhớ và mạng trên máy chạy JMeter chứ không chỉ trên máy chủ. Sau đó tôi sẽ làm script nhẹ đi: chạy non-GUI, bỏ View Results Tree và các listener tương tự, lưu kết quả dạng CSV không kèm nội dung phản hồi, và giữ extractor, assertion ở mức tối thiểu. Phần viết script, tài liệu JMeter khuyên dùng JSR223 với Groovy có cache bản đã biên dịch, thay cho BeanShell chậm hơn nhiều. Nếu vẫn chưa đủ, tôi sẽ tăng heap của Java, rồi mới chuyển sang chạy phân tán. Một cách kiểm tra hay là chạy cùng mức tải từ hai máy: nếu thời gian phản hồi tốt lên thì giới hạn nằm ở máy tạo tải.',
  },
  'qa-j15': {
    q: 'Bạn ghi (record) script trong JMeter thế nào, và cần dọn lại những gì sau đó?',
    short:
      'JMeter có HTTP(S) Test Script Recorder, nó đứng làm proxy giữa trình duyệt và máy chủ; cần cài chứng chỉ của nó để đọc được HTTPS. Bản ghi chỉ là bản nháp: tôi sẽ bỏ file tĩnh và lệnh gọi bên thứ ba, đưa host vào cấu hình chung, xử lý correlation cho token, tham số hóa dữ liệu, thêm timer và assertion.',
    a: 'JMeter có HTTP(S) Test Script Recorder. Nó hoạt động như một proxy: trỏ trình duyệt vào đó, cài chứng chỉ của JMeter để nó đọc được HTTPS, rồi đi hết luồng cần ghi. Bản ghi chỉ là bản nháp. Tôi sẽ bỏ các lệnh gọi tới bên thứ ba như analytics, vì không được dồn tải lên hệ thống không phải của mình, và loại ảnh cùng các file tĩnh khác. Sau đó tôi sẽ đưa host vào HTTP Request Defaults, gom yêu cầu bằng Transaction Controller đặt tên theo bước nghiệp vụ, thay giá trị động bằng correlation, thay dữ liệu cố định bằng file CSV, rồi thêm think time và assertion. Nếu chỉ test API, tôi sẽ bỏ qua bước ghi và dựng yêu cầu từ tài liệu API.',
  },
  'qa-j16': {
    q: 'Bạn đưa JMeter vào pipeline CI/CD thế nào?',
    short:
      'Tôi sẽ để file .jmx trong Git và chạy non-GUI, truyền host và số người dùng bằng property. Assertion hỏng không tự làm build thất bại, nên tôi sẽ thêm một bước so kết quả với ngưỡng như p95 và tỉ lệ lỗi. Bài test ngắn chạy thường xuyên; bài test tải đầy đủ chạy theo lịch.',
    a: 'Tôi đang học JMeter, và đây là cách tôi sẽ làm. Tôi sẽ để file .jmx và dữ liệu của nó trong Git, pipeline chạy JMeter ở chế độ non-GUI, còn host, số người dùng và thời lượng truyền bằng property. Có một chi tiết quan trọng: khi các yêu cầu bị lỗi, bản thân JMeter thường vẫn kết thúc với mã thành công, nên build vẫn xanh. Vì vậy pipeline cần một bước đọc kết quả và đánh hỏng build khi vượt ngưỡng, ví dụ tỉ lệ lỗi trên một phần trăm hoặc p95 trên hai giây. Performance plugin của Jenkins hoặc JMeter Maven plugin làm được việc này. Tôi sẽ chạy một bài ngắn, nhẹ sau mỗi lần deploy để bắt sớm việc chậm đi, còn bài test tải đầy đủ chạy theo lịch trên môi trường riêng, vì máy CI dùng chung cho số liệu không ổn định.',
  },
  'qa-j17': {
    q: 'So sánh JMeter với k6 hoặc Gatling, bạn thấy thế nào?',
    short:
      'JMeter có giao diện, hỗ trợ nhiều giao thức và dễ bắt đầu, nhưng file XML khó review và mỗi người dùng là một thread nên tốn bộ nhớ hơn. Hai công cụ kia tôi mới tìm hiểu qua tài liệu: k6 và Gatling viết bằng code nên hợp với Git và CI hơn, thường tốn ít tài nguyên hơn. Tôi sẽ chọn theo giao thức cần test và kỹ năng của team.',
    a: 'Tôi đang học JMeter và chưa dùng k6 hay Gatling, nên so sánh này đến từ việc đọc tài liệu chứ không phải kinh nghiệm. JMeter có giao diện, kho plugin lớn và hỗ trợ nhiều giao thức ngoài HTTP như JDBC, JMS, nên tester không mạnh về code vẫn bắt đầu nhanh. Điểm yếu là test plan lưu dạng XML, khó review trong pull request, và mỗi người dùng ảo là một thread nên cần nhiều bộ nhớ hơn cho cùng mức tải. Với k6, script là JavaScript; với Gatling là Java, Kotlin, Scala hoặc JavaScript, nên cả hai hợp với quản lý phiên bản và CI, và thường mô phỏng được nhiều người dùng hơn trên một máy. Tôi sẽ chọn JMeter khi cần nhiều giao thức hoặc team thích giao diện, chọn k6 hay Gatling khi developer cũng cùng phụ trách test hiệu năng.',
  },
  'qa-j18': {
    q: 'Bạn thiết kế bài test JMeter cho luồng đăng nhập và chuyển tiền thế nào?',
    short:
      'Tôi sẽ đọc tài khoản từ file CSV, đăng nhập, lấy token, xem số dư, rồi gửi lệnh chuyển tiền với mã tham chiếu không trùng. Mỗi bước nằm trong một Transaction Controller, có think time, và assertion kiểm tra trạng thái chuyển tiền là thành công. Chạy xong tôi sẽ đối chiếu trong database xem tổng tiền có khớp và có giao dịch trùng không.',
    a: 'Tôi đang học JMeter, và đây là cách tôi sẽ thiết kế. Tôi sẽ bắt đầu từ mục tiêu, ví dụ 50 lệnh chuyển tiền mỗi giây với p95 dưới hai giây. Thread Group đọc tài khoản từ file CSV, để mỗi người dùng có một tài khoản khác nhau và đủ số dư. Các bước gồm đăng nhập, xem số dư, tạo lệnh chuyển, xác nhận và kiểm tra trạng thái, mỗi bước nằm trong một Transaction Controller riêng. Sau khi đăng nhập tôi sẽ lấy token và gửi kèm qua Header Manager, còn mỗi lệnh chuyển có một mã tham chiếu không trùng. Nếu người dùng thường giữ đăng nhập, tôi sẽ đặt bước đăng nhập trong Once Only Controller, nếu không thì tải đăng nhập sẽ cao vô lý. Tôi sẽ kiểm tra trạng thái nghiệp vụ là thành công chứ không chỉ mã 200. Chạy xong tôi sẽ đối chiếu trong database: tổng ghi nợ bằng tổng ghi có, không có lệnh nào bị trùng hay treo. Ở môi trường test, OTP cần mã cố định hoặc phần giả lập đã thống nhất với team.',
    followUps: [
      {
        question: 'Bạn có chạy bài test này trên production không?',
        answer: 'Mặc định là không. Nó tạo giao dịch thật và có thể ảnh hưởng khách hàng. Tôi sẽ dùng môi trường giống production, và chỉ tính tới production khi có phê duyệt bằng văn bản, khung giờ ít người dùng, tài khoản test riêng và điều kiện dừng rõ ràng.',
      },
    ],
  },
};
